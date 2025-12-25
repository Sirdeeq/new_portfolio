import CountUp from 'react-countup'
import '../../assets/css/skills-cinematic.css';

const FactV1 = () => {
    const skillsData = [
        // Development Skills
        {
            category: "Development",
            icon: "fas fa-code",
            skills: [
                { name: "HTML5 & CSS3", percentage: 95 },
                { name: "JavaScript & TypeScript", percentage: 85 },
                { name: "React.js & Next.js", percentage: 85 },
                { name: "React Native", percentage: 80 },
                { name: "Node.js & Express", percentage: 75 },
                { name: "Database Management", percentage: 75 },
                { name: "Cloud Deployment", percentage: 75 }
            ]
        },
        // Design Skills
        {
            category: "Design",
            icon: "fas fa-palette",
            skills: [
                { name: "UI/UX Design", percentage: 85 },
                { name: "Graphic Design", percentage: 90 },
                { name: "Adobe Photoshop", percentage: 80 },
                { name: "Figma & Prototyping", percentage: 85 },
                { name: "Branding & Identity", percentage: 80 }
            ]
        },
        // Photography Skills
        {
            category: "Photography",
            icon: "fas fa-camera",
            skills: [
                { name: "Portrait Photography", percentage: 85 },
                { name: "Event Photography", percentage: 80 },
                { name: "Creative Photography", percentage: 80 },
                { name: "Photo Editing", percentage: 75 },
                { name: "Visual Storytelling", percentage: 85 }
            ]
        },
        // Videography Skills
        {
            category: "Videography",
            icon: "fas fa-video",
            skills: [
                { name: "Video Production", percentage: 75 },
                { name: "Video Editing", percentage: 85 },
                { name: "Motion Graphics", percentage: 70 },
                { name: "Social Media Videos", percentage: 90 },
                { name: "Cinematic Storytelling", percentage: 80 }
            ]
        }
    ];

    return (
        <>
            <div className="cinematic-skills-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 offset-lg-2">
                            <div className="site-heading text-center">
                                <h4 className="sub-title">Top Skills</h4>
                                <h2 className="title">See my expertise</h2>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="container">
                    <div className="skills-grid">
                        {skillsData.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="skill-category-card">
                                <div className="category-header">
                                    <div className="category-icon">
                                        <i className={category.icon}></i>
                                    </div>
                                    <h3 className="category-title">{category.category}</h3>
                                </div>
                                
                                <div className="skills-list">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex} className="skill-item">
                                            <div className="skill-info">
                                                <span className="skill-name">{skill.name}</span>
                                                <span className="skill-percentage">
                                                    <CountUp end={skill.percentage} enableScrollSpy={true} />%
                                                </span>
                                            </div>
                                            <div className="skill-progress">
                                                <div 
                                                    className="skill-progress-bar"
                                                    style={{ width: `${skill.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default FactV1;