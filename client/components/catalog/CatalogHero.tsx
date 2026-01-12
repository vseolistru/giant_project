import { Link } from 'react-router-dom';

// "url('/static/images/catalog_hero.jpg')"
export default function MountainBikesPage({ path }) {

	return (
		<>
		    {/* Хлебные крошки */}
      <div className="relative w-full h-64 bg-cover bg-center"
           style={{
             backgroundImage: "url('/static/images/catalog_hero.jpg')",
           }}
      >
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          	<h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider mt-24">
            	Велосипеды Giant
			</h1>
        </div>

        {/* Хлебные крошки — поверх, по правому краю */}
      <div className="absolute top-24 left-1/2 transform -translate-x-1/2 text-sm text-gray-300 space-x-1 -ml-44">
        <Link to="/" className="hover:text-white">Главная</Link>
        <span>/</span>
          {/* {path==='cart'? (<span className="text-orange-400">Каталог</span> ): (null)  */}
          {path ? (<span className='text-orange-400'>{ path }</span>) : (null)} 
      </div>
      </div>
	</>
	);
};