"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { CheckCircle } from "lucide-react"

// Schema for MARKA/YAYINCI/AJANS form
const businessFormSchema = z.object({
  companyName: z.string().min(2, {
    message: "Şirket adı en az 2 karakter olmalıdır.",
  }),
  firstName: z.string().min(2, {
    message: "İsim en az 2 karakter olmalıdır.",
  }),
  lastName: z.string().min(2, {
    message: "Soyisim en az 2 karakter olmalıdır.",
  }),
  jobTitle: z.string().min(2, {
    message: "Görev en az 2 karakter olmalıdır.",
  }),
  email: z.string().email({
    message: "Geçerli bir e-posta adresi giriniz.",
  }),
  phone: z.string().min(10, {
    message: "Geçerli bir telefon numarası giriniz.",
  }),
  country: z.string().min(1, {
    message: "Lütfen bir ülke seçiniz.",
  }),
  companyWebsite: z.string().url({
    message: "Geçerli bir website URL'si giriniz.",
  }),
})

// Schema for INFLUENCER form
const influencerFormSchema = z.object({
  firstName: z.string().min(2, {
    message: "İsim en az 2 karakter olmalıdır.",
  }),
  lastName: z.string().min(2, {
    message: "Soyisim en az 2 karakter olmalıdır.",
  }),
  socialMediaUsername: z.string().min(2, {
    message: "Instagram/TikTok kullanıcı adı en az 2 karakter olmalıdır.",
  }),
  email: z.string().email({
    message: "Geçerli bir e-posta adresi giriniz.",
  }),
  phone: z.string().min(10, {
    message: "Geçerli bir telefon numarası giriniz.",
  }),
})

const countries = [
  "Türkiye",
  "Amerika Birleşik Devletleri",
  "Birleşik Krallık",
  "Almanya",
  "Fransa",
  "Hollanda",
  "Kanada",
  "Avustralya",
  "Diğer"
]

export function DemoRequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState("business")

  const businessForm = useForm<z.infer<typeof businessFormSchema>>({
    resolver: zodResolver(businessFormSchema),
    defaultValues: {
      companyName: "",
      firstName: "",
      lastName: "",
      jobTitle: "",
      email: "",
      phone: "",
      country: "",
      companyWebsite: "",
    },
  })

  const influencerForm = useForm<z.infer<typeof influencerFormSchema>>({
    resolver: zodResolver(influencerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      socialMediaUsername: "",
      email: "",
      phone: "",
    },
  })

  async function onSubmitBusiness(values: z.infer<typeof businessFormSchema>) {
    setIsSubmitting(true)
    
    try {
      console.log("Business form values:", values)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting business form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function onSubmitInfluencer(values: z.infer<typeof influencerFormSchema>) {
    setIsSubmitting(true)
    
    try {
      console.log("Influencer form values:", values)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting influencer form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-lg font-semibold mb-2">Teşekkürler!</h3>
            <p className="text-muted-foreground">
              Demo talebiniz başarıyla gönderildi. Ekibimiz 24 saat içinde sizinle iletişime geçecektir.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detaylarınızı doldurun</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="business">MARKA/YAYINCI/AJANS</TabsTrigger>
            <TabsTrigger value="influencer">INFLUENCER</TabsTrigger>
          </TabsList>

          <TabsContent value="business" className="mt-6">
            <Form {...businessForm}>
              <form onSubmit={businessForm.handleSubmit(onSubmitBusiness)} className="space-y-6">
                <FormField
                  control={businessForm.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Şirket Adı *</FormLabel>
                      <FormControl>
                        <Input placeholder="Şirket adınızı giriniz" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={businessForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İsim *</FormLabel>
                        <FormControl>
                          <Input placeholder="İsminizi giriniz" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={businessForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Soyisim *</FormLabel>
                        <FormControl>
                          <Input placeholder="Soyisminizi giriniz" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={businessForm.control}
                  name="jobTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Görevi *</FormLabel>
                      <FormControl>
                        <Input placeholder="Görevinizi giriniz" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={businessForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail *</FormLabel>
                      <FormControl>
                        <Input placeholder="E-posta adresinizi giriniz" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={businessForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tel *</FormLabel>
                      <FormControl>
                        <Input placeholder="Telefon numaranızı giriniz" type="tel" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={businessForm.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ülke *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Ülkenizi seçiniz" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country} value={country}>
                              {country}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={businessForm.control}
                  name="companyWebsite"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Şirket Website *</FormLabel>
                      <FormControl>
                        <Input placeholder="https://www.example.com" type="url" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Gönderiliyor..." : "Demo Talep Et"}
                </Button>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="influencer" className="mt-6">
            <Form {...influencerForm}>
              <form onSubmit={influencerForm.handleSubmit(onSubmitInfluencer)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={influencerForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İsim *</FormLabel>
                        <FormControl>
                          <Input placeholder="İsminizi giriniz" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={influencerForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Soyisim *</FormLabel>
                        <FormControl>
                          <Input placeholder="Soyisminizi giriniz" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={influencerForm.control}
                  name="socialMediaUsername"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Instagram/TikTok Kullanıcı Adı *</FormLabel>
                      <FormControl>
                        <Input placeholder="@kullaniciadi" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={influencerForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail *</FormLabel>
                      <FormControl>
                        <Input placeholder="E-posta adresinizi giriniz" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={influencerForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tel *</FormLabel>
                      <FormControl>
                        <Input placeholder="Telefon numaranızı giriniz" type="tel" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Gönderiliyor..." : "Demo Talep Et"}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
} 