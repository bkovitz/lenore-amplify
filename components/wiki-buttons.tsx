"use client";
import styles from './wiki-buttons.module.css'

export default function WikiButtons() {
   return (
      
         <div className={styles["button-bar"]}>
            <button>Edit</button>
         
         <div className={styles["more-buttons"]}>
               <button>History</button>
               <button>Home</button>
               <button>Recent</button>
               <button>All</button>
         </div>
      </div>
   )
}
