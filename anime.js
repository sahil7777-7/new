gsap.to(".overlay", {
  opacity: 1,
  duration: 2,
  repeat: -1,
  yoyo: true
});

gsap.from(".c1",{
  y:500,
  duration:3,
  delay:1,
  rotate:"360deg",
  opacity:0,
  stagger:1,
  repeat:-1,
  yoyo:true,
})
gsap.from(".c2",{
  y:-500,
  delay:1,
  duration:3,
  rotate:"360deg",
  opacity:0,
  stagger:1,
  repeat:-1,
  yoyo:true,
})
gsap.from(".inner-box",{
  y:15,
  duration:1,
  stagger:1,
  repeat:-1,
  yoyo:true,
})
gsap.from(".brand",{
  y:-20,
  duration:2,
  opacity:0,
})