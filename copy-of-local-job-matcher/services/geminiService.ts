import { GoogleGenAI, Type } from "@google/genai";
import type { CandidateProfile, Job } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const jobSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: 'A unique identifier for the job posting.' },
        title: { type: Type.STRING },
        company: { type: Type.STRING },
        location: { type: Type.STRING },
        salary: { type: Type.STRING, description: 'A string representing the salary, e.g., "₹8,00,000 - ₹10,00,000 per year".' },
        jobType: { type: Type.STRING, enum: ['Full-time', 'Part-time', 'Freelance'] },
        source: { type: Type.STRING, enum: ['LinkedIn', 'Local Newspaper', 'Online Job Portal'] },
        description: { type: Type.STRING },
        requirements: { type: Type.ARRAY, items: { type: Type.STRING } },
        contactInfo: { type: Type.STRING, description: 'An email address or link to apply.' },
    },
    required: ['id', 'title', 'company', 'location', 'salary', 'jobType', 'source', 'description', 'requirements', 'contactInfo']
};

export const fetchJobMatches = async (profile: CandidateProfile): Promise<Job[]> => {
    const currencyInstruction = "Indian Rupees (INR, ₹)";

    const prompt = `
        You are an expert local job market analyst and recruitment assistant. Your task is to generate a list of 20 realistic, fictional job postings that are the best possible match for the provided candidate profile.

        The job postings must be sourced from a mix of 'Local Newspaper', 'LinkedIn', and 'Online Job Portals'.
        The job types must be a mix of 'Full-time', 'Part-time', and 'Freelance'.

        **Crucially, all salary information for all jobs MUST be in ${currencyInstruction}, regardless of the job's location.**

        Use the following candidate profile to generate the job matches:
        - Skills: ${profile.skills}
        - Location: ${profile.location}
        - Availability: ${profile.availability}
        - Education: ${profile.education}
        - Experience Level: ${profile.experienceLevel}

        For each job posting, create plausible details including a company name, a detailed job description, specific requirements, and contact information. Ensure the location and job type of the generated jobs are relevant to the candidate's profile. Generate a unique ID for each job.

        Return the list of jobs as a JSON array that conforms to the provided schema. Do not include any text, explanations, or markdown formatting outside of the JSON array.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: jobSchema
                },
            },
        });
        
        const jsonText = response.text.trim();
        const jobs: Job[] = JSON.parse(jsonText);
        return jobs;
    } catch (error) {
        console.error("Error fetching job matches from Gemini API:", error);
        throw new Error("Failed to fetch job matches. Please try again.");
    }
};