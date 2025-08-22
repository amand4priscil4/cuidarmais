import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { ProfessionalDashboard } from './components/ProfessionalDashboard';
import { PatientInterface } from './components/PatientInterface';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Separator } from './components/ui/separator';
import { Search, User, FileText, Bell, Calendar, Users, Activity, LogOut } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<'professional' | 'patient'>('professional');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Simulação de dados de pacientes para busca
  const patients = [
    { id: 1, name: 'Maria Silva', age: 45, condition: 'Diabetes Tipo 2', lastVisit: '2024-08-20' },
    { id: 2, name: 'João Santos', age: 62, condition: 'Hipertensão', lastVisit: '2024-08-18' },
    { id: 3, name: 'Ana Costa', age: 38, condition: 'Asma', lastVisit: '2024-08-22' },
    { id: 4, name: 'Carlos Lima', age: 55, condition: 'Cardiopatia', lastVisit: '2024-08-19' },
  ];

  // Dados de prescrições
  const prescriptions = [
    { 
      id: 1, 
      patient: 'Maria Silva', 
      medication: 'Metformina 850mg', 
      dosage: '1 comp. 2x/dia',
      date: '2024-08-20',
      status: 'active'
    },
    { 
      id: 2, 
      patient: 'João Santos', 
      medication: 'Losartana 50mg', 
      dosage: '1 comp. 1x/dia',
      date: '2024-08-18',
      status: 'active'
    },
  ];

  const handleLogin = (type: 'professional' | 'patient') => {
    setUserType(type);
    setIsAuthenticated(true);
    setCurrentPage(type === 'professional' ? 'dashboard' : 'appointments');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserType('professional');
    setCurrentPage('dashboard');
  };

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPatientsPage = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Busca de Pacientes</h1>
          <p className="text-muted-foreground">
            Encontre e gerencie informações dos pacientes
          </p>
        </div>
      </div>

      {/* Busca */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Paciente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                placeholder="Digite o nome ou condição do paciente..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                aria-label="Buscar paciente"
              />
            </div>
            <Button onClick={() => setIsLoading(!isLoading)}>
              Buscar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resultados */}
      <Card>
        <CardHeader>
          <CardTitle>Pacientes Encontrados ({filteredPatients.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredPatients.length > 0 ? (
            <div className="space-y-4">
              {filteredPatients.map((patient) => (
                <div key={patient.id} className="relative p-4 rounded-lg border">
                  <div className="flex items-center pr-24">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="p-2 bg-primary/10 rounded-full">
                        <User className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-medium">{patient.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {patient.age} anos • {patient.condition}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Última visita: {new Date(patient.lastVisit).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button size="sm" aria-label={`Ver detalhes de ${patient.name}`}>
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" aria-hidden="true" />
              <h3 className="font-medium mb-2">Nenhum paciente encontrado</h3>
              <p className="text-muted-foreground">
                Tente ajustar os termos da busca
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderPrescriptionsPage = () => (
    <div className="space-y-6">
      <div>
        <h1>Prescrições Médicas</h1>
        <p className="text-muted-foreground">
          Gerencie prescrições e medicamentos dos pacientes
        </p>
      </div>

      <div className="grid gap-4">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium">{prescription.patient}</h3>
                    <Badge variant={prescription.status === 'active' ? 'default' : 'secondary'}>
                      {prescription.status === 'active' ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm">
                      <strong>Medicamento:</strong> {prescription.medication}
                    </p>
                    <p className="text-sm">
                      <strong>Posologia:</strong> {prescription.dosage}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Prescrito em: {new Date(prescription.date).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Editar
                  </Button>
                  <Button variant="outline" size="sm">
                    Imprimir
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button className="w-full">
        <FileText className="h-4 w-4 mr-2" aria-hidden="true" />
        Nova Prescrição
      </Button>
    </div>
  );

  const renderAlertsPage = () => (
    <div className="space-y-6">
      <div>
        <h1>Central de Alertas</h1>
        <p className="text-muted-foreground">
          Gerencie alertas e notificações do sistema
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-destructive" aria-hidden="true" />
              Alertas Críticos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 rounded-lg border-l-4 border-l-destructive bg-destructive/5">
                <h4 className="font-medium text-destructive">Pressão Arterial Elevada</h4>
                <p className="text-sm text-muted-foreground">Maria Silva - 180/110 mmHg</p>
                <p className="text-xs text-muted-foreground mt-1">Há 15 minutos</p>
              </div>
              <div className="p-3 rounded-lg border-l-4 border-l-orange-500 bg-orange-50">
                <h4 className="font-medium text-orange-700">Glicemia Alterada</h4>
                <p className="text-sm text-muted-foreground">João Santos - 250 mg/dL</p>
                <p className="text-xs text-muted-foreground mt-1">Há 1 hora</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" aria-hidden="true" />
              Monitoramento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Pacientes monitorados</span>
                <Badge>127</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Alertas hoje</span>
                <Badge variant="destructive">8</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Emergências ativas</span>
                <Badge variant="destructive">2</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderProfilePage = () => (
    <div className="space-y-6">
      <div>
        <h1>Perfil do Usuário</h1>
        <p className="text-muted-foreground">
          Gerencie suas informações pessoais e configurações
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informações Pessoais</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Nome Completo</label>
              <Input value={userType === 'professional' ? 'Dr. João Silva' : 'Maria Santos'} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input value={userType === 'professional' ? 'joao.silva@hospital.com' : 'maria.santos@email.com'} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Telefone</label>
              <Input value="(11) 99999-9999" />
            </div>
            {userType === 'professional' && (
              <div>
                <label className="block text-sm font-medium mb-1">CRM</label>
                <Input value="123456" />
              </div>
            )}
          </div>
          <Separator />
          <div className="flex gap-2">
            <Button>Salvar Alterações</Button>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sair da Conta
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    if (userType === 'patient') {
      return <PatientInterface currentPage={currentPage} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <ProfessionalDashboard />;
      case 'patients':
        return renderPatientsPage();
      case 'prescriptions':
        return renderPrescriptionsPage();
      case 'alerts':
        return renderAlertsPage();
      case 'profile':
        return renderProfilePage();
      default:
        return <ProfessionalDashboard />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      userType={userType}
      onNavigate={handleNavigation}
    >
      {renderCurrentPage()}
    </Layout>
  );
}
