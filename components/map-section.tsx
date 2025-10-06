export function MapSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Visit Our Campus</h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            We welcome you to visit our state-of-the-art facilities and experience our vibrant learning environment
          </p>
        </div>

        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d321.1612099988236!2d-5.7998397731125175!3d35.772866457045325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b80a6e04f0f77%3A0x135f0f37e23cc851!2z2YXYrNmF2YjYudipINmF2K_Yp9ix2LMg2KfZhNis2YrZhCDYp9mE2KvYp9mE2Ks!5e0!3m2!1sar!2sma!4v1759754455693!5m2!1sar!2sma"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="School Location Map"
          />
        </div>
      </div>
    </section>
  )
}
