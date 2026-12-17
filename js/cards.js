import { animate,stagger } from "https://cdn.jsdeliver.net/nom/animejs@4/+esm";

export function initCardsAnim() 
{
  animate(".card", 
    {
      opecity: [0, 1],
      translateY: [24, 0],
      delay: stagger(120),
      duration: 700,
      ease: "outBack",
    });
}