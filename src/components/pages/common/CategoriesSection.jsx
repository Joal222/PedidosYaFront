import React from "react";

const categories = [
  { name: "Construcción", image: "https://ramoncabado.com/wp-content/uploads/2021/06/materiales-01.jpg" },
  { name: "Electrodomésticos", image: "https://cdn.computerhoy.com/sites/navi.axelspringer.es/public/media/image/2020/12/11-mitos-electrodomesticos-hora-dejes-creerte-2157733.jpg" },
  { name: "Electrónicos", image: "https://www.rysh.com.mx/assets/img/acerca-producos-informaticos-tecnologicos.jpg" }
];

function CategoriesSection() {
  return (
    <div className="container mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
      {categories.map((category) => (
        <div
          key={category.name}
          className="bg-white rounded-lg shadow-md overflow-hidden"
        >
          <img
            className="w-full h-32 sm:h-48 object-cover"
            src={category.image}
            alt={category.name}
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold">{category.name}</h3>
            <p className="mt-2 text-gray-600">Explora los mejores productos en {category.name}.</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CategoriesSection;
