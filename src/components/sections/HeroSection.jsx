import React from 'react'
import '../../styles/Hero.css'
import { useState } from 'react'
import { useEffect } from 'react'
import client from './../../sanityClient'
import { urlFor } from '../../imageUrl'

const HeroSection = () => {
    const API_URL = import.meta.env.API_URL
    const [data, setData] = useState(null)


    const getHeroData = async () => {
        const query = `*[_type=="hero"]{name,title,subtitle,buttonText,buttonLink,profileImage,heroImage}`
        try {
            const response = await client.fetch(query)
            setData(response[0])
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getHeroData()
    }, [])



    return (
        <section className="hero" id='home'>
            {/* <!-- GREEN MOUNTAIN WAVE --> */}
            <svg className='wave-bg' id="svg" viewBox="0 0 1440 690" xmlns="http://www.w3.org/2000/svg">
                <path d="M 0,700 L 0,262 C 102.58717948717944,236.24102564102566 205.17435897435888,210.4820512820513 272,197 
            C 338.8256410256411,183.5179487179487 369.8897435897437,182.31282051282056 449,235 C 528.1102564102563,287.68717948717944 
            655.2666666666665,394.26666666666665 746,374 C 836.7333333333335,353.73333333333335 891.0435897435898,206.62051282051283 
            969,177 C 1046.9564102564102,147.37948717948717 1148.5589743589744,235.2512820512821 1231,269 C 1313.4410256410256,
            302.7487179487179 1376.7205128205128,282.374358974359 1440,262 L 1440,700 L 0,700 Z"
                    stroke="none" strokeWidth="0" fill="#14b789" fillOpacity="1" ></path>
            </svg>
            <div className="hero-content">
                <div className="hero-left">
                    <div className="hero-intro">
                        <div className="hero-avatar">
                            {
                                data?.profileImage && <img src={urlFor(data?.profileImage).url()} alt="profile" />
                            }

                        </div>

                        <h2 className="hero-greeting">Hello Friend! I am {data?.name}</h2>
                    </div>
                    <h1 className="hero-title" style={{ fontSize: '36px' }}>{data?.title}</h1>
                    <h2 className="hero-title">{data?.subtitle}</h2>

                    <a className="hero-btn" href={data?.buttonLink}>{data?.buttonText}</a>
                </div>

                <div className="hero-right">
                    <div className='hero-right-avatar'>
                        {
                            data?.heroImage &&<img src={urlFor(data?.heroImage).url()} />
                        }
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection