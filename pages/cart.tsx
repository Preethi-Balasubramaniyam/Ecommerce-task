import Image from "next/image";
import styles from "../styles/Cart.module.css";

export default function Cart() {
    return(
        <>
        <div id="cart-page" className={styles.cartPage}>
        <h1>Cart</h1>
        <div className={styles.carts}>
        <div className={styles.cart}>
            <Image src={"https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w="} alt="Cart Image" width={100} height={100} className={styles.cartImage} />
            <div className={styles.cartdetails}>
            <h2>Shoes</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, ipsam, aperiam possimus </p>
            <p>Price : $100</p>
            <p>Rating : 4.5</p>
            
            </div>
            <div className={styles.cartbutton}>
                <button>Buy now</button>
            </div>
            
        </div>
        <div className={styles.cart}>
            <Image src={"https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w="} alt="Cart Image" width={100} height={100} className={styles.cartImage} />
            <div className={styles.cartdetails}>
            <h2>Shoes</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, ipsam, aperiam possimus </p>
            <p>Price : $100</p>
            <p>Rating : 4.5</p>
            
            </div>
            <div className={styles.cartbutton}>
                <button>Buy now</button>
            </div>
        </div>
        <div className={styles.cart}>
            <Image src={"https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w="} alt="Cart Image" width={100} height={100} className={styles.cartImage} />
            <div className={styles.cartdetails}>
            <h2>Shoes</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, ipsam, aperiam possimus </p>
            <p>Price : $100</p>
            <p>Rating : 4.5</p>
            
            </div>
            <div className={styles.cartbutton}>
                <button>Buy now</button>
            </div>
        </div>
        <div className={styles.cart}>
            <Image src={"https://media.istockphoto.com/id/184276818/photo/red-apple.jpg?s=612x612&w=0&k=20&c=NvO-bLsG0DJ_7Ii8SSVoKLurzjmV0Qi4eGfn6nW3l5w="} alt="Cart Image" width={100} height={100} className={styles.cartImage} />
            <div className={styles.cartdetails}>
            <h2>Shoes</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, ipsam, aperiam possimus </p>
            <p>Price : $100</p>
            <p>Rating : 4.5</p>
            
            </div>
            <div className={styles.cartbutton}>
                <button>Buy now</button>
            </div>
        </div>
        </div>
        </div>
        
        </>
    )
}