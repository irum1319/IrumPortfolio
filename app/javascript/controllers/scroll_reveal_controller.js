import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["reveal", "skillBar", "navbar", "mobileMenu"]

  connect() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            this.observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    this.skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const width = entry.target.dataset.width
            entry.target.style.setProperty("--bar-width", `${width}%`)
            entry.target.classList.add("animated")
            this.skillObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    this.revealTargets.forEach((el) => this.observer.observe(el))
    this.skillBarTargets.forEach((el) => this.skillObserver.observe(el))

    this.handleScroll = this.handleScroll.bind(this)
    window.addEventListener("scroll", this.handleScroll, { passive: true })
  }

  disconnect() {
    this.observer.disconnect()
    this.skillObserver.disconnect()
    window.removeEventListener("scroll", this.handleScroll)
  }

  handleScroll() {
    if (this.hasNavbarTarget) {
      this.navbarTarget.classList.toggle("scrolled", window.scrollY > 50)
    }
  }

  toggleMenu() {
    if (this.hasMobileMenuTarget) {
      this.mobileMenuTarget.classList.toggle("open")
    }
  }

  closeMenu() {
    if (this.hasMobileMenuTarget) {
      this.mobileMenuTarget.classList.remove("open")
    }
  }

  handleSubmit(event) {
    event.preventDefault()
  }
}
