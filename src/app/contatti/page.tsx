import { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'Contatti',
  description: 'Contatta Sviluppo Basilicata per informazioni su incentivi, progetti e servizi.',
};

export default function ContattiPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Contatti' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Contatti</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Hai bisogno di informazioni? Contattaci per qualsiasi domanda su incentivi,
            progetti e servizi offerti da Sviluppo Basilicata.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#003E58]">Sede</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#4274BE] mt-0.5" />
                    <div>
                      <p className="font-medium text-[#54595F]">Sviluppo Basilicata</p>
                      <p className="text-[#7A7A7A] text-sm">
                        Via Example, 123<br />
                        85100 Potenza PZ
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#4274BE] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#7A7A7A]">Telefono</p>
                      <a
                        href="tel:+390971000000"
                        className="font-medium text-[#54595F] hover:text-[#4274BE]"
                      >
                        0971 000000
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#4274BE] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#7A7A7A]">Email</p>
                      <a
                        href="mailto:info@sviluppobasilicata.it"
                        className="font-medium text-[#54595F] hover:text-[#4274BE] break-all"
                      >
                        info@sviluppobasilicata.it
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-[#4274BE] mt-0.5" />
                    <div>
                      <p className="text-sm text-[#7A7A7A]">PEC</p>
                      <a
                        href="mailto:pec@pec.sviluppobasilicata.it"
                        className="font-medium text-[#54595F] hover:text-[#4274BE] break-all"
                      >
                        pec@pec.sviluppobasilicata.it
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-[#003E58] flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#4274BE]" />
                    Orari
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b border-border">
                        <td className="py-2 text-[#7A7A7A]">Lunedì - Venerdì</td>
                        <td className="py-2 text-right font-medium text-[#54595F]">9:00 - 17:00</td>
                      </tr>
                      <tr className="border-b border-border">
                        <td className="py-2 text-[#7A7A7A]">Sabato</td>
                        <td className="py-2 text-right font-medium text-[#54595F]">Chiuso</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-[#7A7A7A]">Domenica</td>
                        <td className="py-2 text-right font-medium text-[#54595F]">Chiuso</td>
                      </tr>
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#003E58]">Inviaci un messaggio</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="nome" className="block text-sm font-medium text-[#54595F] mb-1">
                          Nome *
                        </label>
                        <Input
                          id="nome"
                          name="nome"
                          required
                          placeholder="Il tuo nome"
                        />
                      </div>
                      <div>
                        <label htmlFor="cognome" className="block text-sm font-medium text-[#54595F] mb-1">
                          Cognome *
                        </label>
                        <Input
                          id="cognome"
                          name="cognome"
                          required
                          placeholder="Il tuo cognome"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[#54595F] mb-1">
                          Email *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="La tua email"
                        />
                      </div>
                      <div>
                        <label htmlFor="telefono" className="block text-sm font-medium text-[#54595F] mb-1">
                          Telefono
                        </label>
                        <Input
                          id="telefono"
                          name="telefono"
                          type="tel"
                          placeholder="Il tuo telefono"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="oggetto" className="block text-sm font-medium text-[#54595F] mb-1">
                        Oggetto *
                      </label>
                      <Input
                        id="oggetto"
                        name="oggetto"
                        required
                        placeholder="Oggetto del messaggio"
                      />
                    </div>

                    <div>
                      <label htmlFor="messaggio" className="block text-sm font-medium text-[#54595F] mb-1">
                        Messaggio *
                      </label>
                      <textarea
                        id="messaggio"
                        name="messaggio"
                        required
                        rows={5}
                        placeholder="Scrivi il tuo messaggio..."
                        className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        id="privacy"
                        name="privacy"
                        type="checkbox"
                        required
                        className="mt-1"
                      />
                      <label htmlFor="privacy" className="text-sm text-[#7A7A7A]">
                        Ho letto e accetto l&apos;
                        <a href="/privacy" className="text-[#4274BE] hover:underline">
                          informativa sulla privacy
                        </a>
                        *
                      </label>
                    </div>

                    <Button type="submit" className="w-full sm:w-auto bg-[#4274BE] hover:bg-[#003E58]">
                      <Send className="h-4 w-4 mr-2" />
                      Invia messaggio
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Map */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#003E58] mb-6">Dove siamo</h2>
            <div className="aspect-video rounded-xl overflow-hidden border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.0!2d15.8!3d40.64!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPotenza!5e0!3m2!1sit!2sit!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mappa sede Sviluppo Basilicata"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

