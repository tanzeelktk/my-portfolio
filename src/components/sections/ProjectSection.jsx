import React from 'react'
import './../../styles/ProjectSection.css'
import { urlFor } from '../../imageUrl'
import client from '../../sanityClient'
import { useState, useEffect } from 'react'

const ProjectSection = () => {

    const [projectData, setProjectData] = useState([])

    const getProjectData = async () => {
        const query = `*[_type=="projects"]{title,name,image}`
        try {
            const response = await client.fetch(query)
            setProjectData(response)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getProjectData()
    }, [])

    return (
        <section className='project-container' id='projects'>
            <div className='project-container-wraper'>
                <div className='project-main-header'>
                    <h2>Our Projects</h2>
                </div>
                <div className='project-content'>
                    {
                        projectData && projectData.length > 0 && (
                            projectData.map((project, index) => {
                                return (
                                    <div key={index} className='project-card'>
                                        <div className='project-card-header'>
                                            <div className='project-card-title'>
                                                <p>{project.title}</p>
                                                <h3>{project.name}</h3>
                                            </div>
                                            <div className='project-card-btn'>
                                                <button className='btn-code'>Get Code</button>
                                                <button className='btn-demo'>Live Demo</button>
                                            </div>
                                        </div>
                                        <div className='project-image'>
                                            <img src={urlFor(project.image).url()} alt="" />
                                        </div>
                                    </div>
                                )
                            })
                        )
                    }
                </div>
            </div>
        </section>
    )
}

export default ProjectSection