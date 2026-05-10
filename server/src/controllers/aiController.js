const Anthropic = require('@anthropic-ai/sdk');
const db = require('../config/database');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || 'mock-api-key', 
});

const generateStudentSynthesis = async (req, res) => {
    const { student_id } = req.params;

    try {
        // Fetch student data, grades, absences to pass to the AI
        db.get(`SELECT * FROM users WHERE id = ? AND role = 'STUDENT'`, [student_id], (err, student) => {
            if (err) return res.status(500).json({ message: 'Database error', error: err.message });
            if (!student) return res.status(404).json({ message: 'Student not found' });

            db.all(`SELECT g.*, s.name as subject_name FROM grades g JOIN subjects s ON g.subject_id = s.id WHERE g.student_id = ?`, [student_id], async (err, grades) => {
                if (err) return res.status(500).json({ message: 'Database error', error: err.message });
                
                db.all(`SELECT * FROM absences WHERE student_id = ?`, [student_id], async (err, absences) => {
                    if (err) return res.status(500).json({ message: 'Database error', error: err.message });

                    const totalAbsences = absences.length;
                    const justifiedAbsences = absences.filter(a => a.is_justified).length;
                    
                    const gradesSummary = grades.map(g => `${g.subject_name}: ${g.score}`).join('\n');
                    
                    const prompt = `
                    You are an educational AI assistant for a School Tracking System.
                    Please write a brief synthesis (2-3 paragraphs) of the student's performance based on the following data:
                    
                    Student Name: ${student.name}
                    Total Absences: ${totalAbsences} (Justified: ${justifiedAbsences})
                    
                    Grades:
                    ${gradesSummary || 'No grades recorded yet.'}
                    
                    Provide an encouraging but objective assessment of their performance, highlighting strengths and areas for improvement. Be professional and write in French.
                    `;

                    // If mock key, return a mock response
                    if (process.env.ANTHROPIC_API_KEY === 'mock-api-key' || !process.env.ANTHROPIC_API_KEY) {
                        return res.json({ 
                            synthesis: "Cette évaluation est générée automatiquement. L'étudiant présente de bons résultats dans l'ensemble. Ses absences sont dans la moyenne. Continuez vos efforts pour le prochain trimestre !" 
                        });
                    }

                    try {
                        const msg = await anthropic.messages.create({
                            model: "claude-3-opus-20240229",
                            max_tokens: 1000,
                            temperature: 0.7,
                            system: "You are a professional educational AI assistant.",
                            messages: [
                                {"role": "user", "content": prompt}
                            ]
                        });

                        res.json({ synthesis: msg.content[0].text });
                    } catch (apiError) {
                        res.status(500).json({ message: 'AI API Error', error: apiError.message });
                    }
                });
            });
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { generateStudentSynthesis };
