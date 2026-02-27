import React, { useState } from 'react'
import './searchCom.css'

export default function SearchCom() {
    const[active, setActive] = useState(false)
    const [search, setSearch] = useState('');

    let array = [
        {
            name: 'Fashion',
            image: 'https://blog.indifi.com/wp-content/uploads/2019/06/eCommerce-business-449x300.jpg',
        },
        {
            name: 'coffee',
            image: 'https://blog.indifi.com/wp-content/uploads/2019/06/eCommerce-business-449x300.jpg',
        },
        {
            name: 'Fashion',
            image: 'https://blog.indifi.com/wp-content/uploads/2019/06/eCommerce-business-449x300.jpg',
        },
        {
            name: 'Fashion',
            image: 'https://blog.indifi.com/wp-content/uploads/2019/06/eCommerce-business-449x300.jpg',
        }
    ]


    const filterSearchData = array.filter((obj) => obj.name.toLowerCase().includes(search)).slice(0, 8)
    return (
        <div className={`search-wrapper ${active ? "active" : ""}`}>
            <input
                type="text"
                placeholder="Search here"
                onFocus={() => setActive(true)}
                onBlur={() => setTimeout(() => setActive(false), 200)}
            />

            <div className={`search-dropdown ${active ? "show" : ""}`}>
                {
                    filterSearchData.map((item, index) => {
                        return (
                            <div className="searchItem" key={index}>
                                <img src={item.image} alt="" />
                                <span>{item.name}</span>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}