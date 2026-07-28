function Categories() {

  const categories = [
    {
      name: "Men",
      image: "/categories/men.jpg"
    },
    {
      name: "Women",
      image: "/categories/women.jpg"
    },
    {
      name: "Shoes",
      image: "/categories/shoes.jpg"
    },
    {
      name: "Accessories",
      image: "/categories/accessories.jpg"
    }
  ];


  return (

    <section className="categories-section">

      <h2>
        Shop By Category
      </h2>


      <div className="categories-grid">

        {
          categories.map((category,index)=>(

            <div 
              className="category-card"
              key={index}
            >

              <img 
                src={category.image}
                alt={category.name}
              />


              <div className="category-overlay">

                <h3>
                  {category.name}
                </h3>


                <button>
                  Shop Now
                </button>

              </div>


            </div>

          ))
        }

      </div>

    </section>

  )

}


export default Categories;

// function Categories() {

//   const categories = [
//     {
//       number: "01",
//       name: "Men",
//       text: "Modern Essentials",
//       image: "/categories/men.jpg"
//     },
//     {
//       number: "02",
//       name: "Women",
//       text: "Elegant Collection",
//       image: "/categories/women.jpg"
//     },
//     {
//       number: "03",
//       name: "Shoes",
//       text: "Premium Footwear",
//       image: "/categories/shoes.jpg"
//     },
//     {
//       number: "04",
//       name: "Accessories",
//       text: "Luxury Details",
//       image: "/categories/accessories.jpg"
//     }
//   ];


//   return (

//     <section className="luxury-category">

//       <div className="category-header">

//         <span>
//           COLLECTIONS
//         </span>

//         <h2>
//           Shop By Category
//         </h2>

//         <p>
//           Discover our exclusive fashion collections
//         </p>

//       </div>


//       <div className="luxury-grid">


//         {
//           categories.map((item,index)=>(

//             <div 
//               className="luxury-card"
//               key={index}
//             >

//               <img 
//                 src={item.image}
//                 alt={item.name}
//               />


//               <div className="luxury-content">


//                 <small>
//                   {item.number}
//                 </small>


//                 <h3>
//                   {item.name}
//                 </h3>


//                 <p>
//                   {item.text}
//                 </p>


//                 <button>
//                   Explore →
//                 </button>


//               </div>


//             </div>

//           ))
//         }


//       </div>


//     </section>

//   )

// }


// export default Categories;