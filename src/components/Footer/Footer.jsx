import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h3>Faculty of Computing and Data Science</h3>
          <p>
            Supporting teaching, research, and innovation in computing and data science.
          </p>
        </div>

        <div className="footer__section">
          <h3>Contact&Socials</h3>
          <p>Email: fcds-dean@alexu.edu.eg</p>
          <p>
            <a href="https://www.facebook.com/FCDS.AlexU" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <br />
            <a href="https://www.youtube.com/@%D9%83%D9%84%D9%8A%D8%A9%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA%D9%88%D8%B9%D9%84%D9%88%D9%85%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA-%D8%AC%D8%A7%D9%85%D8%B9" target="_blank" rel="noreferrer">
              YouTube
            </a>
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 FCDS. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
