// // animations.js (import this in your component or layout)
// import { useEffect } from "react";

// export const useScrollReveal = () => {
//     useEffect(() => {
//         const sections = document.querySelectorAll('.section');

//         const observer = new IntersectionObserver(
//             entries => {
//                 entries.forEach(entry => {
//                     if (entry.isIntersecting) {
//                         entry.target.classList.add('visible');
//                     }
//                 });
//             },
//             { threshold: 0.15 }
//         );

//         sections.forEach(section => observer.observe(section));

//         return () => observer.disconnect();
//     }, []);
// };
