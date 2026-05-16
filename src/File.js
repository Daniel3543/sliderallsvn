import React, { useState } from 'react';
// Slider > Ներսից;
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import i_1 from './image/1.jpg';
import i_2 from './image/2.jpg';
import i_3 from './image/3.jpg';
import i_4 from './image/4.jpg';
import i_5 from './image/5.jpg';
import i_6 from './image/6.jpg';
import i_7 from './image/7.jpg';
import i_8 from './image/8.jpg';

export default function File() {
    const arr = [i_1, i_2, i_3, i_4, i_5, i_6, i_7, i_8];
    const [chip, set_chip] = useState(0);

    let qanak = parseInt(-(arr.length - 1)+"00");


    const for_right = () => { chip > qanak ? set_chip(chip - 100) : set_chip(0); }
    const for_left  = () => { chip < 0     ? set_chip(chip + 100) : set_chip(qanak)  }
    
    return (
        <div className="container">

            <div className="lines">
                <button onClick={for_left}><FaChevronLeft /></button>
                <button onClick={for_right}><FaChevronRight /></button>
            </div>

            <div className="fake" style={{ top : `${chip}%`, height : Math.abs(qanak - 100)+"%" }}>
                {
                    arr.map((elem, index) => {
                        return (
                            <div className="block" style={{ background : `url(${elem})` }} key={index}></div>
                        )
                    })
                }
            </div>


        </div>
    )
}

// Գաղտնիք Առանձնացնել Մեկը Մյուսից div_երով;
// Օրինակ;

// div > Սլակններ;

// div > Նկարններ;
