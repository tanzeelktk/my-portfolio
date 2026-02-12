import React, { useEffect, useState } from 'react'
import './../../styles/Contact.css'
import { FaFacebookF, FaLinkedin, FaTwitter } from 'react-icons/fa'
import client from '../../sanityClient'

const Contact = () => {
     const [contactData, setContactData] = useState([])

    const getContactData = async () => {
        const query = `*[_type=="contact"][0]{email, phone, facebook, linkedin, twitter}`
        try {
            const response = await client.fetch(query)
            setContactData(response)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getContactData()
    }, [])
    return (
        <section className='contact-container' id='contact'>
            <div className='contact-container-wraper'>
                <div className='contact-header'>
                    <h2>Contact Us</h2>
                </div>
                <div className='contact-content'>
                    <div className='contact-info'>

                        <div>
                            <label>Email:</label>
                            <p>{contactData?.email}</p>
                        </div>
                        <div>
                            <label>Call:</label>
                            <p>{contactData?.phone}</p>
                        </div>
                        <div className='social-links'>
                            <label>Stay Connected</label>
                            <div className='contact-social-btn'>
                                <a className='social-btn' href={contactData?.facebook}>
                                    <FaFacebookF />
                                </a>
                                <a className='social-btn' href={contactData?.linkedin}>
                                    <FaLinkedin />
                                </a>
                                <a className='social-btn' href={contactData?.twitter}>
                                    <FaTwitter />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className='contact-form'>
                        <form>
                            <div>
                                <input placeholder='Name' />
                                <input placeholder='Email Address' />
                            </div>
                            <div className='btn-project-group'>
                                <button className='btn-project'>Website</button>
                                <button className='btn-project'>Ecommerce</button>
                                <button className='btn-project'>Backend</button>
                            </div>
                            <textarea placeholder='Tell us about your project' />
                            <button className='btn-send'>Send</button>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact