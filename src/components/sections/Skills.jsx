import React from 'react'
import './../../styles/Skills.css'
import reactIcon from './../../assets/react.svg'
import htmlIcon from './../../assets/html.webp'
import tailwindIcon from './../../assets/tailwind.png'
import nodejsIcon from './../../assets/nodejs.svg'
import cssIcon from './../../assets/css.svg'
import mongoIcon from './../../assets/mongodb.png'
import { useState } from 'react'
import client from '../../sanityClient'
import { useEffect } from 'react'
import { urlFor } from '../../imageUrl'

const Skills = () => {

    const [skillData, setSkillData] = useState([])

    const getSkillData = async () => {
        const query = `*[_type=="skills"]{name,description,image}`
        try {
            const response = await client.fetch(query)
            setSkillData(response)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getSkillData()
    }, [])


    return (
        <section className='skills-container' id='skills'>
            <div className='skills-container-wraper'>
                <div className='skills-heading'>
                    <h1>My Skills</h1>
                </div>
                <div className='skills-cards-container'>
                    {
                        skillData && skillData.length > 0 && (skillData.map((skill, index) => {
                            return (
                                <div key={index} className='skills-card'>
                                    <div className='icon-image'><img src={urlFor(skill.image).url()} /></div>
                                    <h3>{skill.name}</h3>
                                    <p>{skill.description}</p>
                                </div>
                            )
                        }))
                    }
                </div>
            </div>
        </section>
    )
}

export default Skills