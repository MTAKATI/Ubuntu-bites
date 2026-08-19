import Link from 'next/link';

import Header from '@/components/header';
import ImageSlideshow from '@/components/images/image-slideshow';

import classes from './page.module.css';

export default function Home() {
  return (
    <>
      <header className={classes.header}>
        <div className={classes.slideshow}>
          <ImageSlideshow />
        </div>
        <div>
          <div className={classes.hero}>
            <h1>NextLevel Food for NextLevel Foodies</h1>
            <p>Tast & share food from all over the world.</p>
          </div>
          <div className={classes.cts}>
            <Link href="/community">Join the Community!</Link>
            <Link href="/meals">Explore Meals</Link>
          </div>
        </div>
      </header>
      <main>
        <section className={classes.section}>
          <h2>How it works</h2>
          <p>Ubuntu Bites Welcome to Ubuntu Bites—a culinary celebration of South African heritage!

            About At Ubuntu Bites, we bring the warmth and richness of South African flavors to your plate. Our menu is a journey through diverse and authentic tastes, reflecting the spirit of Ubuntu—unity and shared experiences.

            Features Traditional Delights: Explore a menu inspired by South African culinary traditions, each dish prepared with care and authenticity.

            Convenient Ordering: Order online for a hassle-free experience. Choose delivery to your doorstep or opt for pickup if you prefer to savor our dishes on the go.

            Dine-In Experience: Immerse yourself in our cozy restaurant ambiance. Share a meal with friends and family as you enjoy the vibrant atmosphere of Ubuntu Bites.
          </p>
          <p>
            How to Order Online Delivery:

            Visit our website ubuntubites.com. Browse the menu and place your order online. Provide your delivery details and enjoy a delicious meal at your doorstep. Pickup:

            Place an order online. Select "Pickup" during checkout. Collect your order at our restaurant location. Dine-In:

            Walk in and enjoy a delightful meal in our welcoming restaurant. Contact Us Address: Phone: Email: Feedback
          </p>
        </section>
      </main>
    </>
  );
}
