import React, { useContext, useState, useEffect } from 'react'
import logo from '../Assets/myntra-2.svg'
import { SlUser } from "react-icons/sl";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingBag } from "react-icons/md";
import { FiMenu, FiX } from 'react-icons/fi';
import { Link } from "react-router-dom";
import { SearchContext } from '../../contexts/ProductsContext';
import UserContext from '../../contexts/UserContext';
import { IoBagCheckOutline } from "react-icons/io5";


const Navbar = () => {
    const [inputValue, setInputValue] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const { setSearch } = useContext(SearchContext);
    const { user } = useContext(UserContext) || {};

        useEffect(() => {
            // helpful debug when logging in — will show in browser console
            console.log('Navbar - user updated:', user);
        }, [user]);

    const handleSearch = (e) => {
        const v = e.target.value;
        setInputValue(v);
        // update global search term so product lists reactively filter
        if (typeof setSearch === 'function') setSearch(v);
    }
    
    return (
        <div className='w-full bg-white dark:bg-gray-900 shadow-md'>
            <div className='max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3'>
                <div className='flex items-center gap-4'>
                    <Link to={'/'} className='flex items-center'><img src={logo} alt='logo' className='w-10' /></Link>
                    <nav className='hidden md:flex items-center gap-6 text-sm font-medium uppercase'>
                        <Link to={'/clothes'}>Clothes</Link>
                        <Link to={'/gadgets'}>Gadgets</Link>
                        <Link to={'/shoes'}>Shoes</Link>
                        <Link to={'/miscellaneous'}>Miscellaneous</Link>
                    </nav>
                </div>

                <div className='flex-1 mx-4'>
                    <input value={inputValue} type='text' name='search' onChange={handleSearch} placeholder='Search products...' className='w-full sm:w-[450px] px-3 py-2 border rounded bg-white dark:bg-gray-800 text-sm dark:text-white border-gray-300 dark:border-gray-700' />
                </div>

                <div className='flex items-center gap-4'>
                    <Link to={'/profile'} className='flex flex-col items-center text-center text-xs'>
                        <SlUser className='text-[18px]' />
                        <span className='text-[10px] font-medium uppercase text-gray-500'>{user?.name ? user.name : 'Profile'}</span>
                    </Link>

                    <Link to={'/orders'} className='flex flex-col items-center text-center text-xs'>
                        <IoBagCheckOutline className='text-[20px]' />
                        <span className='text-[10px] font-medium uppercase text-gray-500'>Orders</span>
                    </Link>

                    <Link to={'/cart'} className='flex flex-col items-center text-center text-xs'>
                        <MdOutlineShoppingBag className='text-[20px]' />
                        <span className='text-[10px] font-medium uppercase text-gray-500'>{Array.isArray(user?.cart) ? user.cart.length : 0}</span>
                    </Link>

                    {/* mobile menu toggle */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className='md:hidden p-2 rounded'>
                        {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                    </button>
                </div>
            </div>

            {/* mobile dropdown menu */}
            {menuOpen && (
                <div className='md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800'>
                    <div className='max-w-7xl mx-auto px-4 py-3'>
                        <ul className='flex flex-col gap-3 text-sm font-medium uppercase'>
                            <Link to={'/clothes'} onClick={() => setMenuOpen(false)}><li>Clothes</li></Link>
                            <Link to={'/gadgets'} onClick={() => setMenuOpen(false)}><li>Gadgets</li></Link>
                            <Link to={'/shoes'} onClick={() => setMenuOpen(false)}><li>Shoes</li></Link>
                            <Link to={'/miscellaneous'} onClick={() => setMenuOpen(false)}><li>Miscellaneous</li></Link>
                            <Link to={'/orders'} onClick={() => setMenuOpen(false)}><li>Orders</li></Link>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Navbar
