gsap.registerPlugin(ScrollTrigger);

    window.addEventListener("load", function () {

      const wrapper = document.querySelector(".wrapper");
      const zoomImage = document.querySelector("#zoomImage");
      const imageContainer = document.querySelector(".image-container");
      const hero = document.querySelector(".hero");
      const heroContent = document.querySelector(".hero-content");
      const scrollIndicator = document.querySelector(".scroll-indicator");

      gsap.set(heroContent, {
        opacity: 0,
        y: 30
      });

      gsap.set(zoomImage, {
        scale: 1,
        z: 0,
        transformOrigin: "50% 50%"
      });

      gsap.set(imageContainer, {
        opacity: 1
      });

      gsap.set(hero, {
        scale: 1
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=180%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      /*
        Main image zoom.

        We use both scale and translateZ so the zoom has
        a more physical camera-like feeling.
      */
      timeline.to(
        zoomImage,
        {
          scale: 3.2,
          z: 450,
          ease: "power2.in"
        },
        0
      );

      /*
        Fade the foreground near the end of the zoom.
        This reveals the hero underneath.
      */
      timeline.to(
        imageContainer,
        {
          opacity: 0,
          ease: "power2.inOut"
        },
        0.56
      );

      /*
        Underlying image gently pushes forward too,
        matching the feel of the original demo.
      */
      timeline.fromTo(
        hero,
        {
          scale: 1
        },
        {
          scale: 1.1,
          ease: "power1.inOut"
        },
        0
      );

      /*
        Fade out the scroll indicator.
      */
      timeline.to(
        scrollIndicator,
        {
          opacity: 0,
          y: 12,
          duration: 0.2,
          ease: "none"
        },
        0.1
      );

      /*
        Bring the hero copy in as the foreground disappears.
      */
      timeline.to(
        heroContent,
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out"
        },
        0.67
      );

      /*
        Tiny final settle.
      */
      timeline.to(
        hero,
        {
          scale: 1.04,
          duration: 0.25,
          ease: "power2.out"
        },
        0.78
      );

      ScrollTrigger.refresh();

    });