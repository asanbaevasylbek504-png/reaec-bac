import React, { useEffect, useState } from 'react'
import './mosk.css'
import Pro from '../pro/Pro'
import axios from 'axios'
const myAPI = 'https://692692df26e7e41498fab736.mockapi.io/MyAPI'

function Mock() {
    const [pro, setPro] = useState([])

    async function renderPro() {
        try {
            const result = await axios.get(myAPI)
            setPro(result.data)
        }
        catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        renderPro()
    })

    return (
        <div className='mock'>
            {
                pro.map((el) =>{
                    return(
                        <>
                        <Pro key={el.id} data={el}/>
                        </>
                    )
                })
            }
        </div>
    )
}
export default Mock
