import React, { use } from 'react';
import { NavLink } from 'react-router';
const categoryPromise = fetch("/categories.json")
.then((res)=> res.json())
const Categories = () => {
    const categories = use(categoryPromise)
    return (
        // console.log(categoryPromise)
        
        <div className='font-bold' >
            <h1 className='font-bold' >All Categories({categories.length}) </h1>
            <div className='grid grid-cols-1 mt-5 gap-3 ' >

                {categories.map((category)=>(
                    <NavLink key={category.id} to={`/category/${category.id}`}
                    className={"btn bg-base-100 border-0 hover:bg-base-200 font-semibold text-accent "} >
                        {category.name}
                    </NavLink>
                ))}

            </div>
        </div>
    );
};

export default Categories;


// import React, { use } from 'react';
// import { NavLink } from 'react-router';

// const categoryPromise = fetch("/categories.json")
// .then(res => res.json())

// const Ctagories = () => {
//   const categories = use(categoryPromise);

  
//   return (
//     <div>
//       <h2 className='font-bold'>All Categories({categories.length})</h2>
//       <div className='grid grid-cols-1 mt-5 gap-3'>
//         {
//           categories.map(categories => <NavLink
//              to={`/category/${categories.id}`} key={categories.id} className={"btn bg-base-100 border-0 hover:bg-base-300 font-semibold text-[#9F9F9F]"}>{categories.name}</NavLink>)
//         }
//       </div>
//     </div>
//   );
// };

// export default Ctagories;