gsap.registerPlugin(ScrollTrigger);


function scrollbarResponsive() {

	const scrollbar = document.querySelector("#scrollbar");

	class HorizontalScrollPlugin extends Scrollbar.ScrollbarPlugin {
		static pluginName = "horizontalScroll";

		transformDelta(delta, fromEvent) {
			if (!/wheel/.test(fromEvent.type)) {
				return delta;
			}

			const { x, y } = delta;

			return {
				y: 0,
				x: Math.abs(x) > Math.abs(y) ? x : y
			};
		}
	}

	Scrollbar.use(HorizontalScrollPlugin, OverscrollPlugin);


	const myHorizontalScrollbar = Scrollbar.init(scrollbar, {
		damping: 0.02,
		alwaysShowTracks: true,
		thumbMinSize: 50
	});

	myHorizontalScrollbar.setPosition(0, 0);

	ScrollTrigger.scrollerProxy(scrollbar, {
		scrollLeft(value) {
			if (arguments.length) {
				myHorizontalScrollbar.scrollLeft = value;
			}
			return myHorizontalScrollbar.scrollLeft;
		},
		getBoundingClientRect() {
			return {
				top: 0,
				left: 0,
				width: window.innerWidth,
				height: window.innerHeight
			};
		}
	});

	myHorizontalScrollbar.addListener(ScrollTrigger.update);

    gsap.to(".btn-2", {
    	y: 700,
    	scrollTrigger: {
    		id: "trigger1",
    		trigger: ".section-btn2",
    		toggleClass: "active",
    		scrub:1,
    		markers: true,
    		start: "100% 100%",
    		end: "100% 10%",
    		horizontal: true,
    		scroller: scrollbar,
    		refreshPriority: -1,
    	}
    });
  
}
  
  
ScrollTrigger.matchMedia({

  // desktop
  "(min-width: 1024px)": function() {
    // setup animations and ScrollTriggers for screens 800px wide or greater (desktop) here...
    // These ScrollTriggers will be reverted/killed when the media query doesn't match anymore.    

    scrollbarResponsive();

  },

  // mobile
  "(max-width: 1024px)": function() {
    // The ScrollTriggers created inside these functions are segregated and get
    // reverted/killed when the media query doesn't match anymore. 

    Scrollbar.destroy(scrollbar);

    gsap.to(".btn-2", {
      y: 700,
      scrollTrigger: {
        trigger: ".section-btn2",
        toggleClass: "active",
        scrub:1,
        markers: true,
        start: "100% 100%",
        end: "100% 10%",
      }
    });

  },

  // all 
  "all": function() {
    // ScrollTriggers created here aren't associated with a particular media query,
    // so they persist.    
  }

});
  
  
  
  
  
  
  
  
  
  
  



//if (window.matchMedia('(min-width: 1024px)').matches) {
//
//	scrollbarResponsive();
//
//} else {
//	
//	Scrollbar.destroy(scrollbar);
//	gsap.to(".btn-2", {
//		y: 700,
//		scrollTrigger: {
//			trigger: ".section-btn2",
//			toggleClass: "active",
//			scrub:1,
//			markers: true,
//			start: "100% 100%",
//			end: "100% 10%",
//		}
//	});
//
//}
//
//
//window.onresize = function() {
//	if (window.matchMedia('(min-width: 1024px)').matches) {
//		scrollbarResponsive();
//	} else {
//		Scrollbar.destroy(scrollbar);
//		gsap.to(".btn-2", {
//			y: 700,
//			scrollTrigger: {
//				trigger: ".section-btn2",
//				toggleClass: "active",
//				scrub:1,
//				markers: true,
//				start: "100% 100%",
//				end: "100% 10%",
//			}
//		});
//	}
//};