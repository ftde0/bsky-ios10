// polyfills
if (!window.globalThis) {
	window.globalThis = window;
}
function createStack(a) {
	let nj = {};
	a.forEach(function (z) {
		if (!z) return;
		for (let b in z) {
			nj[b] = z[b]
		}
	})
	return nj;
}
if (!Object.fromEntries) {
	Object.fromEntries = function (e) {
		let z = {}
		if (!e) return z;
		if (!e.forEach) {
			for (let x in e) {
				z[x] = e[x]
			}
			return z;
		}
		e.forEach(x => {
			z[x[0]] = z[x[1]]
		})
		return z;
	}
}
if (!Intl.Locale) {
	Intl.Locale = function (z) {
		return {
			"baseName": z,
			"language": z.indexOf("-") !== -1 ? z.split("-")[0] : z
		}
	}
}
if (!Array.prototype.flat) {
	//https://dev.to/chandrapenugonda/polyfill-arrayflat-3ipb
	Array.prototype.flat = function (depth) {
		var flattened = [];
		function flatten(arr, currentDepth) {
			for (var i = 0; i < arr.length; i++) {
				if (Array.isArray(arr[i]) && currentDepth < depth) {
					flatten(arr[i], currentDepth + 1);
				} else {
					flattened.push(arr[i]);
				}
			}
		}
		flatten(this, 0);
		return flattened;
	};
}
if (!URLSearchParams.prototype.sort) {
	URLSearchParams.prototype.sort = function (fn) {
		return this;
	}
}
function toNormalArray(a) {
	let z = []
	a.forEach(function (b) { z.push(b) })
	return z;
}

// problematic browser check
if (navigator.userAgent.indexOf("Chrome/") !== -1) {
	let chromeVer = parseInt(navigator.userAgent.split("Chrome/")[1].split(".")[0])
	if (chromeVer < 80) {
		document.documentElement.className += " may-problem-styles"
	}
}
if (navigator.userAgent.indexOf("Firefox/") !== -1) {
	let ffVer = parseInt(navigator.userAgent.split("Firefox/")[1].split(".")[0])
	if (ffVer < 80) {
		document.documentElement.className += " may-problem-styles"
	}
}

// create mobile ui
let popoutShowing = false;
let test_alwaysCustomMobile = false
if (((window.innerWidth / window.innerHeight) < 1.3) || test_alwaysCustomMobile) {
	document.documentElement.className += " custom-mobile"
	// create mobile popout
	// classic wait for
	function onPopupCreated() {
		let popout = document.querySelector(".css-175oi2r.r-u8s1d.r-vpyjvz.r-1ki14p2.r-1w88a7h")
		popout.className += " left-pane-bar"
		setTimeout(function () {
			popout.querySelectorAll(".css-175oi2r.r-1i6wzkk.r-lrvibr.r-1loqt21.r-1otgn73.r-1awozwy").forEach(function (i) {
				i.addEventListener("click", function () {
					popoutShowing = false;
					popout.className = popout.className.split(" shown").join("")
				})
			})
		}, 1000)
		let popupContainerB = document.createElement("span")
		popupContainerB.className = "custom-popup-btn"
		popupContainerB.innerHTML = "≡"
		document.body.appendChild(popupContainerB)
		popupContainerB.addEventListener("click", function () {
			if (!popoutShowing) {
				popoutShowing = true;
				popout.className += " shown"
			} else {
				popoutShowing = false;
				popout.className = popout.className.split(" shown").join("")
			}
		})
	}
	let x = setInterval(function () {
		if (document.querySelector(".css-175oi2r.r-u8s1d.r-vpyjvz.r-1ki14p2.r-1w88a7h")) {
			clearInterval(x);
			onPopupCreated()
		}
	}, 200)
	// watch for search view and add search bar there
	let y = setInterval(function () {
		document.querySelectorAll(`[data-testid="searchScrollView"]`).forEach(sv => {
			if (sv.querySelector(".searchclone")) return;
			let searchBar = document.querySelector(".css-175oi2r.r-bnwqim.r-1ipicw7");
			let searchInput = searchBar.querySelector("input")
			if (!searchBar) return;
			let searchClone = searchBar.cloneNode(true);
			searchClone.className += " searchclone"
			searchClone.value = ""
			searchInput.value = ""
			searchClone.addEventListener("keydown", function (e) {
				if (e.key && e.key.length == 1) {
					searchInput.value += e.key;
					exposedSearchChangeTextEvent(searchInput.value)
				}
				if (e.key
					&& (e.key.toLowerCase() == "return"
					|| e.key.toLowerCase() == "enter")
					&& exposedSearchEvent) {
					exposedSearchEvent()
				}
			})
			sv.querySelector(".css-175oi2r").prepend(searchClone)
		})
	}, 1500)
}
// js FORCE site height
function hackForceSize() {
	try {
		document.querySelector(".css-175oi2r.r-1pi2tsx.r-14lw9ot").style.height = window.innerHeight + "px"
		if (document.querySelector(".r-1jj8364")
			&& !document.querySelector(".r-1jj8364").querySelector(`[data-testid="homeScreenFeedTabs"]`)
			&& !document.querySelector(".r-1jj8364").innerHTML.includes(">Post<")) {
			document.querySelector(".r-1jj8364").style.height = window.innerHeight + "px"
			document.querySelector(".r-1jj8364").style.display = "block"
		}
	}
	catch (error) { }
}
if (navigator.userAgent.indexOf("iPhone") !== -1) {
	// classic wait for
	let x = setInterval(function () {
		if (document.querySelector(".css-175oi2r.r-1pi2tsx.r-14lw9ot")
		 && document.querySelector(".r-1jj8364")) {
			clearInterval(x);
			hackForceSize()
			window.addEventListener("resize", hackForceSize)
		}
	}, 200)
	// may-problem-styles (images fix)
	document.documentElement.className += " may-problem-styles"
}

//openlog 
let openLog = false;
function openLogAdd(z) {
	if (openLog) {
		if (!document.querySelector(".openlog-log")) {
			let c = document.createElement("p")
			c.className = "openlog-log"
			document.body.appendChild(c)
		}
		document.querySelector(".openlog-log").innerHTML += z + "<br>"
	}
}
// custom create post panel for older browsers
function initCustomCompose() {
	if (document.querySelector(".c-post-compose")) {
		document.querySelector(".c-post-compose").style.zIndex = 4;
		document.querySelector(".c-post-compose textarea").focus()
		return;
	}
	document.documentElement.className += " composer-active"
	let composePanel = document.createElement("div")
	composePanel.className = "c-post-compose"
	composePanel.innerHTML = `<div class="box"><div class="controls"><span class="close">Cancel</span><span class="post">Post</span></div><textarea placeholder="What's up?" maxlength="300"></textarea><div class="files"><div class="list"></div><span class="add">+</span><input type="file" multiple accept="image/*"/><span class="clear-all">[x] clear files</span></div></div>`
	composePanel.style.zIndex = -1;
	document.body.appendChild(composePanel)
	document.querySelector(".c-post-compose textarea").focus()
	document.querySelector(".c-post-compose .close").addEventListener("click", () => {
		document.querySelector(".c-post-compose").remove()
		location.href = location.href.split("/profile/")[0]
	})
	let fileInput = document.querySelector(".c-post-compose input")
	let fileInputFiles = []
	fileInput.addEventListener("change", () => {
		fileInputFiles = []
		document.querySelector(".c-post-compose .files .list").innerHTML = ""
		for (let file in fileInput.files) {
			try {
				let f = fileInput.files[file]
				let fElement = document.createElement("img")
				fElement.src = URL.createObjectURL(f) //this succeeds == valid file
				fileInputFiles.push(f)
				document.querySelector(".c-post-compose .files .list").appendChild(fElement)
			}
			catch (error) { }
		}
		setTimeout(function () {
			console.log(fileInputFiles.length, (!document.querySelector(".c-post-compose.files-added")))
			if (fileInputFiles.length >= 1
				&& !document.querySelector(".c-post-compose.files-added")) {
				composePanel.className += " files-added"
			}
		}, 100)
	})
	let clearBtn = document.querySelector(".c-post-compose .clear-all")
	clearBtn.addEventListener("click", () => {
		fileInputFiles = []
		document.querySelector(".c-post-compose .files .list").innerHTML = ""
		composePanel.className = composePanel.className.split(" files-added").join("")
	})
	let postBtn = document.querySelector(".c-post-compose .post")
	let currentlyPosting = false;
	postBtn.addEventListener("click", () => {
		if (currentlyPosting) return;
		let storage = JSON.parse(localStorage.getItem("root"))
		let service = storage.session.data.service
		while (service.endsWith("/")) {
			service = service.substring(0, service.length - 1)
		}
		let repo = storage.session.data.did
		let auth = storage.session.accounts[0].accessJwt
		currentlyPosting = true;
		postBtn.innerHTML = "----"
		let postData = {
			"$type": "com.atproto.repo.applyWrites#create",
			"collection": "app.bsky.feed.post",
			"value": {
				"$type": "app.bsky.feed.post",
				"createdAt": new Date().toISOString(),
				"text": document.querySelector(".c-post-compose textarea").value
			}
		}
		var additionalFetchesRequired = 0;
		var additionalFetchesDone = 0;
		var replyTo = false;
		if (location.href.indexOf("/profile/") !== -1
			&& location.href.indexOf("/post/") !== -1) {
			// mark this post as a reply
			replyTo = [
				"at://",
				location.href.split("/profile/")[1].split("/")[0],
				"/app.bsky.feed.post/",
				location.href.split("/post/")[1].split("/")[0]
					.split("?")[0].split("#")[0]
			].join("")
			additionalFetchesRequired++
			let apiUrl = [
				service + "/xrpc",
				"/app.bsky.unspecced.getPostThreadV2?anchor=",
				replyTo,
				"&branchingFactor=0&below=0"
			].join("")
			let cr = new XMLHttpRequest();
			cr.open("GET", apiUrl)
			cr.setRequestHeader("authorization", "Bearer " + auth)
			cr.send(null)
			cr.addEventListener("load", function (e) {
				let data = JSON.parse(cr.responseText)
				if (data.thread && data.thread[0] && data.thread[0].value
					&& data.thread[0].value.post
					&& data.thread[0].value.post.uri
					&& data.thread[0].value.post.cid) {
					postData.value.reply = {
						"parent": {
							"uri": data.thread[0].value.post.uri,
							"cid": data.thread[0].value.post.cid
						},
						"root": {
							"uri": data.thread[0].value.post.uri,
							"cid": data.thread[0].value.post.cid
						}
					}
				}
				additionalFetchesDone++
				if (additionalFetchesDone >= additionalFetchesRequired) {
					applyWrites()
				}
			})
		}
		if (fileInputFiles.length >= 1) {
			// upload files
			additionalFetchesRequired += fileInputFiles.length
			fileInputFiles.forEach(file => {
				let apiUrl = [
					service + "/xrpc",
					"/com.atproto.repo.uploadBlob",
				].join("")
				let contentType = "image/png"
				let extension = (
					file.name
					&& file.name.split(".")[file.name.split(".").length - 1]
				)
				if (extension && extension.toLowerCase) {
					extension = extension.toLowerCase()
				}
				switch (extension) {
					case "jpg":
					case "jpeg": {
						contentType = "image/jpg"
						break;
					}
					case "gif": {
						contentType = "image/gif"
						break;
					}
					case "webp": {
						contentType = "image/webp"
						break;
					}
					case "png": {
						contentType = "image/png"
						break;
					}
					default: {
						contentType = false;
					}
				}
				if (!contentType) {
					// invalid file extension, dont upload
					additionalFetchesDone++
					if (additionalFetchesDone >= additionalFetchesRequired) {
						applyWrites()
					}
					return;
				}
				let cr = new XMLHttpRequest();
				cr.open("POST", apiUrl)
				cr.setRequestHeader("authorization", "Bearer " + auth)
				cr.setRequestHeader("content-type", contentType)
				cr.addEventListener("load", function (e) {
					let j = JSON.parse(cr.responseText)
					let blob = j.blob
					if (postData.value.embed && postData.value.embed.images) {
						postData.value.embed.images.push({
							"alt": "",
							"image": blob
						})
					} else {
						postData.value.embed = {
							"$type": "app.bsky.embed.images",
							"images": [{
								"alt": "",
								"image": blob
							}]
						}
					}
					additionalFetchesDone++
					if (additionalFetchesDone >= additionalFetchesRequired) {
						applyWrites()
					}
				})
				let fileRead = new FileReader()
				fileRead.addEventListener("load", (a) => {
					cr.send(a.target.result)
				})
				fileRead.readAsArrayBuffer(file)
			})
		}
		function applyWrites() {
			let apiUrl = [
				service + "/xrpc",
				"/com.atproto.repo.applyWrites",
			].join("")
			let reqData = JSON.stringify({
				"repo": repo,
				"validate": true,
				"writes": [postData]
			})
			let directed = false;
			let cr = new XMLHttpRequest();
			cr.open("POST", apiUrl)
			cr.setRequestHeader("authorization", "Bearer " + auth)
			cr.setRequestHeader("content-type", "application/json")
			cr.send(reqData)
			cr.addEventListener("load", function (e) {
				location.href = location.href.split("/post/")[0];
			})
			setTimeout(() => {
				if (!directed) {
					location.href = location.href.split("/post/")[0]
				}
			}, 3000)
		}
		setTimeout(() => {
			if (additionalFetchesDone >= additionalFetchesRequired) {
				applyWrites()
			}
		}, 1000)
	})
}
//video (& multiple images for old browsers) support
let patchinAssets = []
let patchinLastPut = 0;
function patchinBatchCheck() {
	setTimeout(function () {
		// assuming all are filled now
		patchinAssets.forEach(function (z) {
			if (z && z.post && z.post.embed && z.post.embed.playlist) {
				let feedElement = document.querySelector(
					`[data-testid*="===${z.post.uri}"]:not([data-has-video-patchin])`
				)
				if (!feedElement || !feedElement.querySelector) return; //invalid element
				// schedule add of <video> element, only once
				feedElement.setAttribute("data-has-video-patchin", "true")
				let likeBar = feedElement.querySelector(".css-175oi2r.r-18u37iz.r-1wtj0ep.r-14gqq1x")
				if (!likeBar || !likeBar.parentNode) return; //invalid element
				let videoElement = document.createElement("div")
				videoElement.className = "patchin-video"
				let v = document.createElement("video")
				if (v.canPlayType("application/vnd.apple.mpegURL")) {
					v.src = z.post.embed.playlist
				} else {
					setTimeout(function () {
						let hls = new Hls({})
						hls.loadSource(z.post.embed.playlist)
						hls.attachMedia(v)
					}, 100)
				}
				v.controls = true;
				v.setAttribute("playsinline", "true")
				videoElement.appendChild(v)
				likeBar.parentNode.insertBefore(videoElement, likeBar)
			} else if (z && z.post && z.post.embed
				&& z.post.embed.images && z.post.embed.images.length > 1
				&& document.querySelectorAll(`[data-testid*="===${z.post.uri}"]:not([data-has-img-patchin]) img`).length <= 1) {
				// also add support for multiple images within a post
				// (works on new browsers by default)
				// but not on old ones
				let feedElement = document.querySelector(
					`[data-testid*="===${z.post.uri}"]:not([data-has-img-patchin])`
				)
				if (!feedElement || !feedElement.querySelector) return; //invalid element
				feedElement.setAttribute("data-has-img-patchin", "true")
				let likeBar = feedElement.querySelector(".css-175oi2r.r-18u37iz.r-1wtj0ep.r-14gqq1x")
				if (!likeBar || !likeBar.parentNode) return; //invalid element
				let imgContainer = document.createElement("div")
				imgContainer.className = "patchin-img"
				z.post.embed.images.forEach(function (img) {
					let imgz = document.createElement("img")
					imgz.src = img.thumb || img.fullsize
					imgContainer.appendChild(imgz)
				})
				likeBar.parentNode.insertBefore(imgContainer, likeBar)
			}
		})
	}, 1000)
}
function checkPatchinVideo(t) {
	if (Date.now() - patchinLastPut > 1000) {
		// new feed
		patchinAssets = []
		patchinBatchCheck()
	}
	patchinLastPut = Date.now()
	patchinAssets.push(t)
	return void 0;
}
// util: external get auth
function shortAuth() {
	let storage = JSON.parse(localStorage.getItem("root"))
	if (!storage || !storage.session || !storage.session.data) {
		return { "service": false, "auth": false }
	}
	let service = storage.session.data.service
	while (service.endsWith("/")) {
		service = service.substring(0, service.length - 1)
	}
	let auth = storage.session.accounts[0].accessJwt
	return { "service": service, "auth": "Bearer " + auth }
}
// expose react callbacks for a cloned search bar on custom-mobile
let exposedSearchEvent = false;
let exposedSearchChangeTextEvent = false;
function receiveSearchEvent(e, m) {
	exposedSearchEvent = e;
	exposedSearchChangeTextEvent = m;
}