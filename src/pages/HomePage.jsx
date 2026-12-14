import { Hero } from '../sections/Hero';
import { Categories } from '../sections/Categories';

export function HomePage({ navigate, onSelectCategory }) {
  return (
    <>
      <Hero navigate={navigate} />
      <Categories onSelectCategory={onSelectCategory} />
    </>
  );
}