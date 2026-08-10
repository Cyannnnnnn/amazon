"use client"

import Image from "next/image"
import styles from "@/app/style/amazonsim.module.css"
import { useState } from "react"


export default function Amazonsim() {

    const [position, setPosition] = useState({x:0, y:0})
    const [show, setShow] = useState(false)

    function handleMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(50, Math.min(e.clientX - rect.left, rect.width-50));;
        const y = Math.max(50, Math.min(e.clientY - rect.top, rect.height-50));
        console.log(x, y)
        setPosition({x, y})
    }

   


    const zoom = 4;

    const zoomWindowSize = 700;
    const zoomedImageSize = 2000;

    const rawZoomX =
        -(position.x * zoom) + zoomWindowSize / 2;

    const rawZoomY =
        -(position.y * zoom) + zoomWindowSize / 2;

    const minPosition =
        -(zoomedImageSize - zoomWindowSize);

    const zoomX = Math.max(
        minPosition,
        Math.min(rawZoomX, 0)
    );

    const zoomY = Math.max(
        minPosition,
        Math.min(rawZoomY, 0)
    );
    return (
        <section className={styles.amazonContainer}>
            
            <div className={styles.imageContainer}>
                <Image alt="This is a pic of a cute pug" 
                    src="/cutepug.jpg" 
                    width={500} 
                    height={500} 
                    className={styles.image}
                    onMouseMove={handleMove}
                    onMouseEnter={() => setShow(true)}
                    onMouseLeave={() => setShow(false)}
                />
                {show && <div className={`${styles.zoomContainer}`} style={{top: position.y, left:position.x}}></div>}
            </div>


            
            <div className={styles.zoomIn}>
                {show && <Image alt="This is a pic of a cute pug" 
                    src="/cutepug.jpg" 
                    width={1000} 
                    height={1000} 
                    className={styles.zoomedImage}
                    style={{top: zoomY, left:zoomX}}
                />}
                
            </div>

            
        </section>
    )
}