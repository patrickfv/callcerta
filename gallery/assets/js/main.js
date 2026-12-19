/*
	Multiverse by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$wrapper = $('#wrapper');

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1680px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ '481px',   '736px'  ],
			xsmall:  [ null,      '480px'  ]
		});

	// Hack: Enable IE workarounds.
		if (browser.name == 'ie')
			$body.addClass('ie');

	// Touch?
		if (browser.mobile)
			$body.addClass('touch');

	// Transitions supported?
		if (browser.canUse('transition')) {

			// Play initial animations on page load.
				$window.on('load', function() {
					window.setTimeout(function() {
						$body.removeClass('is-preload');
					}, 100);
				});

			// Prevent transitions/animations on resize.
				var resizeTimeout;

				$window.on('resize', function() {

					window.clearTimeout(resizeTimeout);

					$body.addClass('is-resizing');

					resizeTimeout = window.setTimeout(function() {
						$body.removeClass('is-resizing');
					}, 100);

				});

		}

	// Scroll back to top.
		$window.scrollTop(0);

	// Panels.
		var $panels = $('.panel');

		$panels.each(function() {

			var $this = $(this),
				$toggles = $('[href="#' + $this.attr('id') + '"]'),
				$closer = $('<div class="closer" />').appendTo($this);

			// Closer.
				$closer
					.on('click', function(event) {
						$this.trigger('---hide');
					});

			// Events.
				$this
					.on('click', function(event) {
						event.stopPropagation();
					})
					.on('---toggle', function() {

						if ($this.hasClass('active'))
							$this.triggerHandler('---hide');
						else
							$this.triggerHandler('---show');

					})
					.on('---show', function() {

						// Hide other content.
							if ($body.hasClass('content-active'))
								$panels.trigger('---hide');

						// Activate content, toggles.
							$this.addClass('active');
							$toggles.addClass('active');

						// Activate body.
							$body.addClass('content-active');

					})
					.on('---hide', function() {

						// Deactivate content, toggles.
							$this.removeClass('active');
							$toggles.removeClass('active');

						// Deactivate body.
							$body.removeClass('content-active');

					});

			// Toggles.
				$toggles
					.removeAttr('href')
					.css('cursor', 'pointer')
					.on('click', function(event) {

						event.preventDefault();
						event.stopPropagation();

						$this.trigger('---toggle');

					});

		});

		// Global events.
			$body
				.on('click', function(event) {

					if ($body.hasClass('content-active')) {

						event.preventDefault();
						event.stopPropagation();

						$panels.trigger('---hide');

					}

				});

			$window
				.on('keyup', function(event) {

					if (event.keyCode == 27
					&&	$body.hasClass('content-active')) {

						event.preventDefault();
						event.stopPropagation();

						$panels.trigger('---hide');

					}

				});

	// Header.
		var $header = $('#header');

		// Links.
			$header.find('a').each(function() {

				var $this = $(this),
					href = $this.attr('href');

				// Internal link? Skip.
					if (!href
					||	href.charAt(0) == '#')
						return;

				// Redirect on click.
					$this
						.removeAttr('href')
						.css('cursor', 'pointer')
						.on('click', function(event) {

							event.preventDefault();
							event.stopPropagation();

							window.location.href = href;

						});

			});

	// Footer.
		var $footer = $('#footer');

		// Copyright.
		// This basically just moves the copyright line to the end of the *last* sibling of its current parent
		// when the "medium" breakpoint activates, and moves it back when it deactivates.
			$footer.find('.copyright').each(function() {

				var $this = $(this),
					$parent = $this.parent(),
					$lastParent = $parent.parent().children().last();

				breakpoints.on('<=medium', function() {
					$this.appendTo($lastParent);
				});

				breakpoints.on('>medium', function() {
					$this.appendTo($parent);
				});

			});

	// Main.
		var $main = $('#main');

		// Thumbs.
			$main.children('.thumb').each(function() {

				var	$this = $(this),
					$image = $this.find('.image'), $image_img = $image.children('img'),
					x;

				// No image? Bail.
					if ($image.length == 0)
						return;

				// Image.
				// This sets the background of the "image" <span> to the image pointed to by its child
				// <img> (which is then hidden). Gives us way more flexibility.

					// Set background.
						$image.css('background-image', 'url(' + $image_img.attr('src') + ')');

					// Set background position.
						if (x = $image_img.data('position'))
							$image.css('background-position', x);

					// Hide original img.
						$image_img.hide();

			});

		// Poptrox.
		 $main.poptrox({
			baseZIndex: 20000,
				caption: function($a) {
					var s = '';

					$a.nextAll().each(function() {
						s += this.outerHTML;
					});

					return s;

				},
				usePopupEasyClose: false,
				fadeSpeed: 300,
				onPopupClose: function() { $body.removeClass('modal-active'); },
				onPopupOpen: function() { 
					$body.addClass('modal-active');

					const poptrox_popup = document.getElementsByClassName('poptrox-popup')[0]

					let finded = false;
					const interval = setInterval(function() {
						if (finded) {
							clearInterval(interval);
							return;
						};
						const img = poptrox_popup.querySelector('img');
						if (img) {
							finded = true;
							attachDragZoom(poptrox_popup);
							attachDragZoomPointer(poptrox_popup);
						}
					}, 100)
				},
				overlayOpacity: 0,
				popupCloserText: '',
				popupHeight: 150,
				popupLoaderText: '',
				popupSpeed: 300,
				popupWidth: 150,
				selector: '.thumb > a.image',
				usePopupCaption: true,
				usePopupCloser: true,
				usePopupDefaultStyling: false,
				usePopupForceClose: true,
				usePopupLoader: true,
				usePopupNav: true,
				windowMargin: 50
			});
			
			breakpoints.on('<=xsmall', function() {
				$main[0]._poptrox.windowMargin = 0;
			});
			
			breakpoints.on('>xsmall', function() {
				$main[0]._poptrox.windowMargin = 50;
			});

		function attachDragZoom(wrapper, options = {}) {
			const imgElement = wrapper.querySelector('img');
			const maxScale = options.maxScale ?? 2.5;
			const dragThreshold = options.dragThreshold ?? 6; 

			let isPointerDown = false;
			let hasDragged = false;
			let startX = 0;
			let startY = 0;

			function getRelativeOrigin(clientX, clientY) {
				const rect = imgElement.getBoundingClientRect();
				const xPercent = ((clientX - rect.left) / rect.width) * 100;
				const yPercent = ((clientY - rect.top) / rect.height) * 100;
			return {
				x: Math.max(0, Math.min(100, xPercent)),
				y: Math.max(0, Math.min(100, yPercent)),
			};
		}

		function applyZoom(scale, originX, originY) {
			imgElement.style.transformOrigin = `${originX}% ${originY}%`;
			imgElement.style.transform = `scale(${scale})`;
		}
		
		function resetZoom() {
			isPointerDown = false;
			hasDragged = false;
			imgElement.classList.remove("is-zooming");
			imgElement.style.transform = "scale(1)";
			imgElement.style.transformOrigin = "center center";
		}
		
		function onMouseDown(event) {
			if (event.button !== 0) return;

			isPointerDown = true;
			hasDragged = false;
			startX = event.clientX;
			startY = event.clientY;
		}

		function onMouseMove(event) {
			if (!isPointerDown) return;

			const deltaX = event.clientX - startX;
			const deltaY = event.clientY - startY;
			const distance = Math.hypot(deltaX, deltaY);

			if (!hasDragged && distance >= dragThreshold) {
				hasDragged = true;
				imgElement.classList.add("is-zooming");
			}

			if (hasDragged) {
			const origin = getRelativeOrigin(event.clientX, event.clientY);
			applyZoom(maxScale, origin.x, origin.y);
			}
		}

		function onMouseUp() {
			if (!isPointerDown) return;
			resetZoom();
		}

		wrapper.addEventListener("dblclick", () => {
			applyZoom(maxScale, origin.x, origin.y)
		})

		wrapper.addEventListener("mousedown", onMouseDown);
		wrapper.addEventListener("mousemove", onMouseMove);
		wrapper.addEventListener("mouseup", onMouseUp);
		wrapper.addEventListener("blur", resetZoom);

		return () => {
			wrapper.removeEventListener("mousedown", onMouseDown);
			wrapper.removeEventListener("mousemove", onMouseMove);
			wrapper.removeEventListener("mouseup", onMouseUp);
			wrapper.removeEventListener("blur", resetZoom);
		};
	}

	function attachDragZoomPointer(wrapper, options = {}) {
		const imgElement = wrapper.querySelector('img');
		if (!imgElement) return () => {};

		const maxScale = options.maxScale ?? 2.5;
		const dragThreshold = options.dragThreshold ?? 6;

		let activePointerId = null;
		let hasDragged = false;
		let startX = 0;
		let startY = 0;

		imgElement.draggable = false;
		imgElement.style.touchAction = "none";

		function resetZoom() {
			activePointerId = null;
			hasDragged = false;
			imgElement.style.transform = "scale(1)";
			imgElement.style.transformOrigin = "center center";
		}

		function onDragStart(event) {
			event.preventDefault();
		}

		function onPointerDown(event) {
			if (event.pointerType === "mouse" && event.button !== 0) return;

			activePointerId = event.pointerId;
			hasDragged = false;
			startX = event.clientX;
			startY = event.clientY;
			imgElement.setPointerCapture(event.pointerId);
		}

		function onPointerMove(event) {
			if (event.pointerId !== activePointerId) return;

			const distance = Math.hypot(event.clientX - startX, event.clientY - startY);
				if (!hasDragged && distance >= dragThreshold) {
				hasDragged = true;
			}

			if (hasDragged) {
				const rect = imgElement.getBoundingClientRect();
				const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
				const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
				imgElement.style.transformOrigin = `${x}% ${y}%`;
				imgElement.style.transform = `scale(${maxScale})`;
			}
		}

		function onPointerEnd(event) {
			if (event.pointerId !== activePointerId) return;
			if (imgElement.hasPointerCapture(event.pointerId)) {
				imgElement.releasePointerCapture(event.pointerId);
			}
			resetZoom();
		}

		imgElement.addEventListener("dragstart", onDragStart);
		imgElement.addEventListener("pointerdown", onPointerDown);
		imgElement.addEventListener("pointermove", onPointerMove);
		imgElement.addEventListener("pointerup", onPointerEnd);
		imgElement.addEventListener("pointercancel", onPointerEnd);

		return () => {
			imgElement.removeEventListener("dragstart", onDragStart);
			imgElement.removeEventListener("pointerdown", onPointerDown);
			imgElement.removeEventListener("pointermove", onPointerMove);
			imgElement.removeEventListener("pointerup", onPointerEnd);
			imgElement.removeEventListener("pointercancel", onPointerEnd);
		};
	}

})(jQuery);