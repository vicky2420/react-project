import { Link } from "react-router-dom";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from "react";


function Contact() {
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [mobile, setMobile] = useState(""); 
const [subject, setSubject] = useState("");
const [message, setMessage] = useState("");

const sendMessage = (e) => {
  e.preventDefault();

  const phoneNumber = "916374399829";

  const text = `Hello, I'm ${firstName} ${lastName}
    Mobile: ${mobile}
    Subject: ${subject}
    Message: ${message}`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");

  setFirstName("");
  setLastName("");
  setMobile("");
  setSubject("");
  setMessage("");
  };


  return (
    <>
    <div style={{border: '1px solid black', height: '512px', backgroundColor: "lightgrey"}}>
    <Container>
      <Row>
        <Col>
          <h3 style={{padding: '40px 0 0 0', textAlign: 'center'}}>GET IN TOUCH</h3>
          <h6 style={{padding: '5px', textAlign: 'center', color: 'grey', marginBottom: '20px'}}>
            Also contact with Socialmedia with Anytime!</h6>
          <div style={{marginBottom: '30px'}}>
            <span style={{marginLeft: '45%'}}>
              <i class="bi bi-geo-alt" style={{fontSize: '30px', margin: '10px'}}></i></span>
            <p style={{marginLeft: '170px'}}>KGF Men's Fashion, 123 Fashion Street, <br />
             Varusanadu, Theni - 625579</p>
          </div>
          <div style={{marginBottom: '30px'}}>
            <span style={{marginLeft: '45%'}}>
              <i class="bi bi-telephone" style={{fontSize: '30px', margin: '10px'}}></i></span>
            <p style={{marginLeft: '250px'}}>+91 6374399829</p>
          </div>
          <div style={{marginBottom: '30px'}}>
            <span style={{marginLeft: '45%'}}>
              <i class="bi bi-envelope" style={{fontSize: '30px', margin: '10px'}}></i></span>
            <p style={{marginLeft: '250px'}}>kgfhelp@trent.com</p>
          </div>
        </Col>

        <Col style={{marginTop: '5px'}}>
            <Form style={{border: '1px solid darkgrey', padding: '10px', borderRadius: '10px'}}
             onSubmit={sendMessage} >
              <Row>
                <Col>
                  <h3 style={{padding: '40px 0 0 0', textAlign: 'center'}}>SEND A MESSAGE</h3>
                  <h6 style={{padding: '5px', textAlign: 'center', color: 'grey', marginBottom: '20px'}}>
                  Feel Free To Say Everything And Ask Questions!</h6>
                </Col>
              </Row>

              <Row>
                <Col>
                  <Form.Control placeholder="First name" required
                  value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </Col>
                <Col>
                  <Form.Control placeholder="Last name" required
                  value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </Col>
              </Row>

              <Row style={{ marginTop: "20px" }}>
                <Col>
                  <Form.Control type="tel" placeholder="Mobile number" required
                  value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ""))} />
                </Col>
              </Row>

              <Row>
                <Col>
                  <Form.Control type="text" placeholder="Subject" required
                  style={{marginTop: '18px'}} 
                  value={subject} onChange={(e) => setSubject(e.target.value)} />
                </Col>
              </Row>

              <Row>
                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                  <Form.Control as="textarea" rows={3} placeholder="Message" required
                  style={{marginTop: '18px'}} 
                  value={message} onChange={(e) => setMessage(e.target.value)} />
                </Form.Group>
              </Row> 

              <Button variant="" type="submit"
              style={{border: '3px solid grey', padding: '10px 247px 10px 247px', margin: '10px 0 18px 0'}}>SEND MESSAGE</Button>
            </Form>  
        </Col>
      </Row>
    </Container>
    </div>

    <div>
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
    </div>
    </>
  );
}

export default Contact;
