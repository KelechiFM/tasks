import Image from "next/image";
import { FaHome } from "react-icons/fa";
import { FaSignOutAlt } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

const Navbar = () => {
    return (
      <>
        <nav className="flex gap-4 justify-between py-2 px-6 bg-gray-200 items-center">
            <div className="">
                <h1 className="text-orange-400 font-serif font-bold">
                    PH-H3-Dashboard 
                </h1>
            </div>

            <ul className="flex gap-3 items-center">
                <li className=""> <FaHome className="inline"/> Dashboard <span className="p-4"> || </span> </li>
                <li> Mismanagement </li> 
            </ul>

            <div className=" bg-red-800 hover:bg-red-400 transition-all ease-in-out duration-500  text-white p-3 rounded-md">
                <button className="flex items-center gap-2 cursor-pointer"> <FaSignOutAlt className="" />Logout</button>
            </div>
        </nav>

        
        <div className="p-4">
            <h1> Welcome back, <span className="text-orange-400">XGM 1Sure Player</span>!</h1>
        </div>

        <div className=" flex gap-6 h-[50vh] items-center bg-blue-300 justify-between py-2 px-6 ">

        <div className="bg-white p-12 rounded-l-3xl shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]">
            <h3>
                < FaUsers className="text-5xl  mx-auto"/>
                Total Number of Rego <br />
                Hashers Xmas Run 2025 winners
                <span className="font-bold"> <br />1 </span>
            </h3>
        </div> 

        <div className="bg-yellow-300 p-12 rounded-xs space-y-7 shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]">
            <h3>
                <FaShoppingBag className="text-5xl  mx-auto"/>
                Add Hasher to Xmas RegoListrtrr
            </h3>

            <button className="rounded-md bg-purple-500 py-1 px-4 text-white"><FaPlus className="inline"/>Click to add </button>
        </div>

        <div className="bg-yellow-300 p-12 rounded-xs space-y-7 shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]">
            <h3>
                <FaChartLine className="text-5xl  mx-auto"/>
                Total Hashers in PH-H3  <br /> <span className="font-bold">1</span></h3>
        </div>

        <div className="bg-yellow-300 p-12 rounded-r-3xl">
            <h3>
                <FaUserPlus/>
                PH-H3 Hash Tracker < br /></h3>

                <div className=" flex flex-col ">
                    <button className="rounded-md bg-orange-400 py-2 gap-3 px-4 text-white"> < FaPlus className="inline"/>Add</button><br/>
                    <button className="rounded-md bg-orange-300  py-2 px-4 text-white"> <FaEye className="inline"/>View</button>
                </div>
        </div>

        </div>
        
        <div className=" flex justify-center p-4 text-orange-400 font-bold text-xl">
            <h1>2026 PH-H3 XMAS RUN REGO LIST</h1>
        </div>
      </>
    );
   

};

export default Navbar;