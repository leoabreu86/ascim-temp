"use client"

import { Clock, MapPin, Calendar, Users, Heart, Mail, Send, CheckCircle, Copy } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export default function MaintenancePage() {
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [message, setMessage] = useState("")
  const [name, setName] = useState("")
  const [copied, setCopied] = useState(false)

  const departments = [
    { value: "faleconosco@ascim.org.br", label: "Fale Conosco" },
    { value: "administrativo@ascim.org.br", label: "Administrativo" },
    { value: "comercial@ascim.org.br", label: "Comercial" },
    { value: "financeiro@ascim.org.br", label: "Financeiro" },
    { value: "juridico@ascim.org.br", label: "Jurídico" },
    { value: "presidencia@ascim.org.br", label: "Presidência" },
  ]

  const handleCopyContact = () => {
    if (!selectedDepartment || !name || !message) {
      alert("Por favor, preencha todos os campos.")
      return
    }

    const selectedDept = departments.find((d) => d.value === selectedDepartment)
    const contactInfo = `Para: ${selectedDepartment}
Assunto: Contato de ${name} - ${selectedDept?.label}

Nome: ${name}

Mensagem:
${message}

---
Enviado através do site da ASCIM`

    navigator.clipboard.writeText(contactInfo).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    })
  }

  const generateMailtoLink = () => {
    if (!selectedDepartment || !name || !message) return "#"

    const subject = encodeURIComponent(
      `Contato de ${name} - ${departments.find((d) => d.value === selectedDepartment)?.label}`,
    )
    const body = encodeURIComponent(`Nome: ${name}\n\nMensagem:\n${message}\n\n---\nEnviado através do site da ASCIM`)
    return `mailto:${selectedDepartment}?subject=${subject}&body=${body}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-center">
            <Image
              src="/ascim-logo.png"
              alt="ASCIM - Associação dos Servidores Civis e Militares"
              width={200}
              height={200}
              className="h-16 w-auto"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
            <Clock className="w-10 h-10 text-blue-600" />
          </div>

          <h1 className="text-4xl font-bold text-blue-900 mb-4">Site em Manutenção</h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Estamos trabalhando para melhorar nossos serviços. Em breve estaremos de volta com novidades para nossos
            associados.
          </p>
        </div>

        {/* Organization Info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Associação dos Servidores Civis e Militares</h2>
            <p className="text-lg font-semibold text-blue-700">ASCIM</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Calendar className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Fundação</h3>
                  <p className="text-gray-600">25 de novembro de 1983</p>
                  <p className="text-sm text-gray-500">
                    Registrada no Registro Civil de Pessoas Jurídicas do Rio de Janeiro sob nº 76512
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Endereço</h3>
                  <p className="text-gray-600">
                    Rua da Assembleia, 10 - Sala 3301
                    <br />
                    Centro - Rio de Janeiro - RJ
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Users className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Representação</h3>
                  <p className="text-gray-600">
                    Servidores Civis, Militares e Executivos da Administração Pública Federal, Estadual e Municipal,
                    direta e indireta
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Heart className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Missão</h3>
                  <p className="text-gray-600">
                    Oferecer assistência social e beneficente aos associados e seus familiares, promovendo o bem-estar e
                    fortalecendo a união da categoria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Mail className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-2">Entre em Contato</h2>
            <p className="text-gray-600">Preencha o formulário e escolha como enviar sua mensagem</p>
          </div>

          {copied ? (
            <div className="max-w-2xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-green-900 mb-4">Informações Copiadas!</h3>
              <p className="text-gray-600 mb-4">
                As informações de contato foram copiadas para sua área de transferência.
              </p>
              <p className="text-sm text-gray-500">Cole em seu cliente de email preferido para enviar a mensagem.</p>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Seu Nome
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Digite seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                  Setor de Destino
                </label>
                <select
                  id="department"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Selecione um setor</option>
                  {departments.map((dept) => (
                    <option key={dept.value} value={dept.value}>
                      {dept.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Digite sua mensagem aqui..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <a
                  href={generateMailtoLink()}
                  className={`${
                    !selectedDepartment || !name || !message
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  } text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 text-center`}
                  onClick={(e) => {
                    if (!selectedDepartment || !name || !message) {
                      e.preventDefault()
                      alert("Por favor, preencha todos os campos.")
                    }
                  }}
                >
                  <Send className="w-5 h-5" />
                  <span>Abrir Email</span>
                </a>

                <button
                  onClick={handleCopyContact}
                  className={`${
                    !selectedDepartment || !name || !message
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  } text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2`}
                >
                  <Copy className="w-5 h-5" />
                  <span>Copiar Dados</span>
                </button>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Emails dos Setores:</h4>
                <div className="grid md:grid-cols-2 gap-2 text-sm">
                  {departments.map((dept) => (
                    <div key={dept.value} className="flex items-center space-x-2">
                      <span className="font-medium text-blue-700">{dept.label}:</span>
                      <a href={`mailto:${dept.value}`} className="text-blue-600 hover:underline">
                        {dept.value}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div className="bg-blue-900 rounded-2xl shadow-lg p-8 text-white text-center">
          <h3 className="text-xl font-bold mb-4">Precisa de Ajuda?</h3>
          <p className="text-blue-100 mb-6">
            Para questões urgentes, entre em contato conosco através dos canais habituais ou visite nosso endereço
            físico.
          </p>
          <div className="inline-flex items-center space-x-2 bg-blue-800 px-6 py-3 rounded-lg">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">Rua da Assembleia, 10 - Sala 3301, Centro - RJ</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-blue-100 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8 text-center">
          <p className="text-gray-600 mb-2">© 2024 ASCIM - Associação dos Servidores Civis e Militares</p>
          <p className="text-sm text-gray-500">Entidade de direito privado • Fundada em 1983</p>
        </div>
      </footer>
    </div>
  )
}
