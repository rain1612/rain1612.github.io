// ----------------------------------------------------------
// 상단 메인 탭 (.tab_first_menu) 클릭 시 #s1 ~ #s6 전환
// ----------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const mainTabs = document.querySelectorAll(".tab_first_menu a");
    const sectionIds = ["s1", "s2", "s3", "s4", "s5", "s6"];

    mainTabs.forEach((tab, idx) => {
        tab.addEventListener("click", (e) => {
            e.preventDefault();

            // 1) 모든 탭에서 active 클래스 제거 후 클릭한 탭에만 추가
            mainTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            // 2) 모든 섹션(#s1 ~ #s6) 숨기고 클릭한 인덱스의 섹션만 보이기
            sectionIds.forEach((id, sIdx) => {
                const sectionEl = document.getElementById(id);
                if (sectionEl) {
                    sectionEl.style.display = (idx === sIdx) ? "block" : "none";
                }
            });
        });
    });
});

// ----------------------------------------------------------
// 탑버튼 누를 시 상단으로 이동 (반응형 리사이즈 대응)
// ----------------------------------------------------------
$(function () {
    var $btn = $('.top-button');
    var $visual = $('.event_top');

    if ($visual.length) {
        function toggleTopButton() {
            var pkgBottom = $visual.offset().top + $visual.outerHeight();
            if ($(window).scrollTop() > pkgBottom) {
                $btn.addClass('visible');
            } else {
                $btn.removeClass('visible');
            }
        }

        $(window).on('scroll resize', toggleTopButton);
        toggleTopButton();

        $btn.on('click', function () {
            $('html, body').animate({
                scrollTop: $visual.offset().top
            }, 600);
        });
    }
});