# 📚 Reading Tracker

### **React + TypeScript + Tailwind**

This is my implementation for my **A Personal Reading Tracker Web App**. Instead of messing with the DOM by hand using `querySelector` and manual render loops, this version lets React handle all the heavy lifting declaratively using state, hooks, and clean component architecture.

### **Core Features**

* **Live Book Search:** Hits the public Open Library API to look up books by title, pulling in the author, publication year, and cover art.
* **Library Pipeline:** Let's you add books to your library and cycle them through standard stages: *To Read* $\rightarrow$ *Reading* $\rightarrow$ *Finished*.
* **Filter & Sort:** Easily filter the view by reading status or sort everything by title, author, or the date you added it.
* **Ratings & Stats:** Once a book is moved to "Finished", you can rate it on a 1-5 star scale. The stats bar updates live to show your book counts and average rating.
* **Persistent Memory:** Both your library data and your theme preference are saved to `localStorage`, so everything survives a hard page refresh.
* **Dark Mode Toggle:** Features a full dark-mode theme built using Tailwind's class-based system.
* **Responsive Grid:** Fully responsive layout that looks clean on a tiny mobile screen all the way up to a desktop monitor.
