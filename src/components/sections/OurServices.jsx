import React from 'react'
import './../../styles/OurServices.css'
import { Database, Globe, Monitor, Server } from 'lucide-react'
import { useState } from 'react'
import { useEffect } from 'react'
import client from '../../sanityClient'

const OurServices = () => {
    const [servicesData, setServicesData] = useState([])

    const getServicesData = async () => {
        const query = `*[_type=="services"]{name,description,price,image}`
        try {
            const response = await client.fetch(query)
            setServicesData(response)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getServicesData()
    }, [])
    return (
        <section className='services-container' id='services'>
            <div className='services-container-wraper'>
                <div className='services-main-heading'>
                    <h2>Services</h2>
                </div>
                <div className='services-cards'>
                    {
                        servicesData && servicesData.length > 0 && (
                            servicesData.map((service, index) => {
                                return (
                                    <div key={index} className='card'>
                                        <div className='service-card-header'>
                                            <h3 className='service-card-title'>{service.name}</h3>
                                            <div className='service-card-price'>${service.price}</div>
                                        </div>
                                        <hr className='service-card-divider' />
                                        <p className='service-card-description'>{service.description}</p>
                                        <button className='service-card-button'>Choose Service</button>
                                        <div className='service-icon'><Globe strokeWidth={1.3} size={80} /> </div>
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

export default OurServices