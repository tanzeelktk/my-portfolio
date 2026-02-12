import React from 'react'
import './../../styles/About.css'
import { useState } from 'react'
import client from '../../sanityClient'
import { urlFor } from '../../imageUrl'
import { useEffect } from 'react'

const AboutSection = () => {
    const [data, setData] = useState(null)

    useEffect(()=>{
        getAboutData()
    },[])

    const getAboutData = async () => {
        const query = `*[_type=="about"]{name,description,profileImage,aboutImage}`
        try {
            const response = await client.fetch(query)
            setData(response[0])
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <section className='about-container' id='about'>
            <div className='about-container-wraper'>
                <div className='about-left'>
                    <div className='image-container'>
                        {data?.aboutImage && <img src={urlFor(data?.aboutImage).url()} alt="" />}
                    </div>
                </div>
                <div className='about-right'>
                    <div className='about-heading-content'>
                        <h2 className='about-heading'>About Me</h2>
                        <div className='about-avatar'>
                            {data?.profileImage && <img src={urlFor(data?.profileImage).url()} alt="" />}
                        </div>
                    </div>
                    <h2 className='about-subheading'>Little bit about {data?.name}</h2>
                    <p className='about-content'>{data?.description}</p>
                </div>
            </div>

        </section>
    )
}

export default AboutSection