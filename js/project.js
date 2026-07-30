document.addEventListener("DOMContentLoaded", () => {
    const navigationLinks = document.querySelectorAll(
        ".project-side-navigation a"
    );

    const detailSections = document.querySelectorAll(
        ".project-detail-section[id]"
    );

    const imageButtons = document.querySelectorAll(
        "[data-image]"
    );

    const imageModal =
        document.getElementById("imageModal");

    const imageModalTarget =
        document.getElementById("imageModalTarget");

    const imageModalCaption =
        document.getElementById("imageModalCaption");

    const imageModalClose =
        document.getElementById("imageModalClose");

    /*
     * 왼쪽 목차 클릭 시 해당 영역으로 부드럽게 이동한다.
     */
    navigationLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                !targetId.startsWith("#")
            ) {
                return;
            }

            const targetElement =
                document.querySelector(targetId);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    /*
     * 현재 보고 있는 본문에 맞춰
     * 왼쪽 목차를 활성화한다.
     */
    const updateActiveNavigation = () => {
        const scrollPosition =
            window.scrollY + 180;

        detailSections.forEach((section) => {
            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.offsetHeight;

            const sectionId =
                section.getAttribute("id");

            if (
                scrollPosition >= sectionTop &&
                scrollPosition <
                sectionTop + sectionHeight
            ) {
                navigationLinks.forEach((link) => {
                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${sectionId}`
                    ) {
                        link.classList.add("active");
                    }
                });
            }
        });
    };

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );

    updateActiveNavigation();

    /*
     * 이미지 확대 모달을 연다.
     */
    const openImageModal = (button) => {
        if (
            !imageModal ||
            !imageModalTarget ||
            !imageModalCaption
        ) {
            return;
        }

        const imagePath =
            button.dataset.image;

        const imageAlt =
            button.dataset.alt ||
            "프로젝트 이미지";

        if (!imagePath) {
            return;
        }

        imageModalTarget.src = imagePath;
        imageModalTarget.alt = imageAlt;

        imageModalCaption.textContent =
            imageAlt;

        imageModal.classList.add("open");

        imageModal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "modal-open"
        );
    };

    /*
     * 이미지 확대 모달을 닫는다.
     */
    const closeImageModal = () => {
        if (
            !imageModal ||
            !imageModalTarget
        ) {
            return;
        }

        imageModal.classList.remove("open");

        imageModal.setAttribute(
            "aria-hidden",
            "true"
        );

        imageModalTarget.src = "";
        imageModalTarget.alt = "";

        document.body.classList.remove(
            "modal-open"
        );
    };

    imageButtons.forEach((button) => {
        button.addEventListener("click", () => {
            openImageModal(button);
        });
    });

    if (imageModalClose) {
        imageModalClose.addEventListener(
            "click",
            closeImageModal
        );
    }

    const modalCloseElements =
        document.querySelectorAll(
            "[data-modal-close]"
        );

    modalCloseElements.forEach((element) => {
        element.addEventListener(
            "click",
            closeImageModal
        );
    });

    /*
     * ESC 키를 누르면 확대 화면을 닫는다.
     */
    document.addEventListener(
        "keydown",
        (event) => {
            if (
                event.key === "Escape" &&
                imageModal?.classList.contains("open")
            ) {
                closeImageModal();
            }
        }
    );
});