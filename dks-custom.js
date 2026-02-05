
			let t = 0;
$(".intercom").on("click", function () {
    // alert("click me");
				if (t = 1, $(".navPanel,.intercomCloseBtn").addClass("active"), $(".intercom").removeClass("active"), $(".formBox.intercomFormBox").find("div.whatsappOpenForm").length > 0) return !1;
			
			}), $(".intercomCloseBtn").on("click", function () {
				t = 1, $(".navPanel,.intercomCloseBtn,.intercomFormBox.active").removeClass("active"), $(".intercom").addClass("active")
			}), $(".navPanel .link1").on("click", function () {
				$(".navPanel,.whatsappOpenForm,.meetingOpenForm").removeClass("active"), $(".intercomFormBox,.callbackOpenForm").addClass("active")
			}), $(".navPanel .link2").on("click", function () {
				$(".navPanel,.whatsappOpenForm,.callbackOpenForm").removeClass("active"), $(".intercomFormBox,.meetingOpenForm").addClass("active"), $("#ClientCallForm_location").length > 0 && googlePlacesAutocomplete.init("ClientCallForm_location")
			}), $(".navPanel .link3").on("click", function () {
				if (chatBot.active) {
					const t = helperJS.getCookie("_selcity");
					const e = "Hi Square Yards" + (t && null != t.name ? " " + t.name : "") + ", help me get started!";
					window.open("https://api.whatsapp.com/send?phone=" + chatBot.number + "&text=" + e, "_blank")
				} else $(".navPanel,.meetingOpenForm,.callbackOpenForm").removeClass("active"), $(".intercomFormBox,.whatsappOpenForm").addClass("active")
			}),
	$(".lazy").on("click", function () {
				t = 1, $(".navPanel,.intercomCloseBtn,.intercomFormBox.active").removeClass("active"), $(".intercom").addClass("active")
			})
		