import Hero from './components/Hero';
import SectionHeader from './components/SectionHeader';
import DishCard from './components/DishCard';
import DessertDivider from './components/DessertDivider';
import Footer from './components/Footer';
import { dishes } from './data/dishes';
import './App.css';

export default function App() {
  const mainDishes = dishes.filter((d) => !d.isDessert);
  const desserts = dishes.filter((d) => d.isDessert);

  return (
    <>
      <Hero />

      <section>
        <SectionHeader />

        <div className="menu-container">
          {mainDishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}

          {desserts.length > 0 && <DessertDivider />}

          {desserts.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={mainDishes.length + i} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
