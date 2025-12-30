import React from 'react';
import { Fonts } from 'react-bootstrap-icons';

const styles = {
  heading: {
    padding: "40px 0 0 0",
    textAlign: "center",
  },
  subheading: {
    padding: "5px",
    textAlign: "center",
    color: "grey",
  }
};

function About() {
  
  return (
    <>
    <div style={{backgroundColor: "lightgrey", height: "512px"}}>
      <h1 style={styles.heading}>WHO WE ARE</h1>
      <h3 style={styles.subheading}>A fashion brand from - the house of tata trent ltd</h3>
      
      <h1 style={styles.heading}>WHAT WE DO?</h1>
      <h3 style={styles.subheading}>Offer irresistible fashion at irresistible prices <br />
        constant newness in store</h3>

      <h1 style={styles.heading}>WHAT WE ARE?</h1>
      <h3 style={styles.subheading}>currently in 5 cities in Tamilnadu, coming to your city very soon</h3>
      </div>

    <footer style={{display: "flex", justifyContent: "space-between", backgroundColor: "#4c5763",
      color: "whitesmoke", padding: "15px 0 0 0"}}>
        <div style={{marginLeft: "90px"}}>
          <p>Copyright © 2025 KGF Men's fashion! <br /> Don't miss out on the latest in fashion. <br/> 
          Follow us <i class="bi bi-instagram"></i> @kgfmensfashion, <i class="bi bi-facebook"></i> @KGFMENSFASHION</p>
        </div>  

        <div style={{marginRight: "90px"}}>
          <div><span>Cookie</span> <span>Privacy Policy</span> <span>Terms & Conditions</span></div>
            <p>Contact us- kgfhelp@trent.com <br />
            KGF Men's fashion! Retail Business Associate Enquiry - kgf.rba@trent.com</p>
        </div>
     </footer>
    </>
  )
}

export default About;
