import React from 'react';
import profilePic from '../assets/Profile.jpg';

function About() {
    return (
        <section id="about" style={{padding: '50px', textAlign: 'center'}}>
            <h2>About Me</h2>
            <img src={profilePic} alt="Profile" style={{width: '150px', borderRadius: '50%'}}/>
            <p>sana ako na lang sana bayot sakit mn kaayo ka</p>
        </section>
    )
}


export default About; //This allows you to use it in another file