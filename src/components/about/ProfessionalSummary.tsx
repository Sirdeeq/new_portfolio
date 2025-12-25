const ProfessionalSummary = () => {
    const skills = [
        { category: "Development", items: ["React", "Next.js", "Node.js", "React Native", "JavaScript", "TypeScript"] },
        { category: "Design", items: ["Figma", "Photoshop", "Canva", "UI/UX Design", "Graphic Design"] },
        { category: "Creative", items: ["Photography", "Videography", "CapCut", "After Effects", "Content Creation"] },
        { category: "Healthcare Tech", items: ["Patient Management", "Health Data Systems", "Community Advocacy"] }
    ];

    return (
        <div className="professional-summary mt-40">
            <h4 className="summary-title">Core Competencies</h4>
            <div className="skills-overview">
                {skills.map((skillGroup, index) => (
                    <div key={index} className="skill-group">
                        <h6 className="skill-category">{skillGroup.category}</h6>
                        <div className="skill-items">
                            {skillGroup.items.map((skill, skillIndex) => (
                                <span key={skillIndex} className="skill-badge">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfessionalSummary;