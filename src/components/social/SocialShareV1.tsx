import { Link } from "react-router-dom";

const SocialShareV1 = () => {
    return (
        <>
            <li>
                <Link to="https://linkedin.com/in/sirdeeq-sirdurx-26683822b" target='_blank'>
                    <i className="fab fa-linkedin-in" />
                </Link>
            </li>
            <li>
                <Link to="https://github.com/Sirdeeq" target='_blank'>
                    <i className="fab fa-github" />
                </Link>
            </li>
            <li>
                <Link to="mailto:ssirdeeq@gmail.com" target='_blank'>
                    <i className="fas fa-envelope" />
                </Link>
            </li>
        </>
    );
};

export default SocialShareV1;