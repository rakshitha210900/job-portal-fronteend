import React,{useEffect,useState} from 'react'
import'./Choices.css'
import{Infocard} from './Infocard'

export const Choice=()=> {
    const [choices,setChoices]=useState([])

    useEffect(()=> {
        fetch("http://localhost:8000/api/landing/choices/")
.then(response=>response.json())
.then(data=>setChoices(data))
.catch(error=>console.error(error))

    },[])
     
    return(
        <section className='choice-section'>
            <h2 className='choice-heading'>Why to Choose Job portal?</h2>
            <p className='choice-description'>We are dedicated to providing a seamless and effective job search experience for professionals and a robust platform for employers.</p>
            
            <div className='choice-cards-section'>
                {choices.map((item)=>(
                    <Infocard 
                    key={item.id}
                    infoimage={item.image}
                    heading={item.title}
                    description={item.description}
                    />
                ))}

    
            </div>
        </section>  



        
    )
}