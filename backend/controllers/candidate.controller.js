// POST /candidates → Add a candidate (name, email, phone, resume URL).

import cloudinary from '../config/cloudnary.js';
import Candidate from '../models/candidates.model.js';
import PDFParser from "pdf2json";

export const extractTextFromPDF = (buffer) => {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (err) => reject(err.parserError));
    pdfParser.on("pdfParser_dataReady", (pdfData) => {
      let text = "";
      pdfData.Pages.forEach((page) => {
        page.Texts.forEach((t) => {
          text += decodeURIComponent(t.R[0].T) + " ";
        });
      });
      resolve(text);
    });

    pdfParser.parseBuffer(buffer);
  });
};


export const addCandidate = async (req, res) => {
    const { name, email, phone } = req.body;
    const file = req.file;
    console.log(file, name, email, phone);

    if (!name || !email || !phone || !file) {
        return res.status(400).json({ error: "All fields are required." });
    }

    try {
        // Upload resume to Cloudinary from memory buffer
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                { resource_type: "auto", folder: "resumes" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(file.buffer);
        });

        const resumeUrl = result.secure_url;

        // Parse PDF resume text
        let resumeText = "";
        let extractedName = name;
        let extractedEmail = email;
        let extractedPhone = phone;

        try {
            if (file.mimetype === 'application/pdf') {
                // Parse PDF using pdf2json
                resumeText = await extractTextFromPDF(file.buffer);
                
                // Extract info from resume text
                if (resumeText) {
                    // Name: Look for capitalized words at the beginning
                    const nameMatch = resumeText.match(/^([A-Z][a-z]+ [A-Z][a-z]+)/m);
                    if (nameMatch) extractedName = nameMatch[1];
                    
                    // Email
                    const emailMatch = resumeText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
                    if (emailMatch) extractedEmail = emailMatch[0];
                    
                    // Phone
                    const phoneMatch = resumeText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
                    if (phoneMatch) extractedPhone = phoneMatch[0];
                }
            }
        } catch (pdfError) {
            console.error("PDF parsing error:", pdfError);
            // Continue with provided data if PDF parsing fails
        }

        // Check for missing fields and prompt if needed
        const missingFields = [];
        if (!extractedName || extractedName.trim().length < 2) missingFields.push('name');
        if (!extractedEmail || !extractedEmail.includes('@')) missingFields.push('email');
        if (!extractedPhone || extractedPhone.length < 10) missingFields.push('phone');

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Please provide missing information: ${missingFields.join(', ')}`,
                missingFields,
                extractedData: { name: extractedName, email: extractedEmail, phone: extractedPhone },
                resumeText: resumeText.substring(0, 500) // First 500 chars for context
            });
        }

        const candidate = new Candidate({ 
            name: extractedName, 
            email: extractedEmail, 
            phone: extractedPhone, 
            resumeUrl,
            resumeText: resumeText.substring(0, 2000) // Store first 2000 chars
        });
        await candidate.save();
        res.status(201).json({ 
            success: true,
            message: "Candidate added successfully.", 
            candidate: {
                _id: candidate._id,
                name: candidate.name,
                email: candidate.email,
                phone: candidate.phone,
                resumeUrl: candidate.resumeUrl,
                status: candidate.status
            }
        });
    } catch (error) {
        console.error("Error adding candidate:", error);
        res.status(500).json({ error: "Internal server error." });
    }
};

// get all the candidates only for the interviewer can see
export const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.status(200).json({ success: true, candidates });
  } catch (error) {
    console.error("Error fetching candidates:", error);
    res.status(500).json({ error: "Internal server error." });
  }
};
