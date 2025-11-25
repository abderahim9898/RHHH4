import Layout from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import SummaryCard from "@/components/SummaryCard";
import { useState, useEffect } from "react";
import { getDashboardSummary } from "@/lib/firebase";

const categories = [
  {
    icon: "👥",
    title: "Structure de la main-d'œuvre et du personnel",
    description: "Gérez la hiérarchie organisationnelle et les détails du personnel",
    href: "/workforce",
  },
  {
    icon: "📋",
    title: "Recrutement et intégration",
    description: "Processus d'embauche et d'intégration",
    href: "/recruitment",
  },
  {
    icon: "📅",
    title: "Présence et absentéisme",
    description: "Suivi de la présence et gestion des congés",
    href: "/attendance",
  },
  {
    icon: "⏱️",
    title: "Heures et performance",
    description: "Heures de travail et métriques de performance",
    href: "/performance",
  },
  {
    icon: "📊",
    title: "Rotation et mobilité",
    description: "Transferts d'employés et analyse du roulement",
    href: "/turnover",
  },
  {
    icon: "⚠️",
    title: "Incidents / Discipline",
    description: "Rapports d'incidents et actions disciplinaires",
    href: "/incidents",
  },
  {
    icon: "🚪",
    title: "Suivi des départs ou sorties",
    description: "Gestion des sorties et départs d'employés",
    href: "/departures",
  },
  {
    icon: "🌍",
    title: "Suivi de la main-d'œuvre par secteur",
    description: "Analyses de la main-d'œuvre par secteur",
    href: "/sector",
  },
];

interface DashboardSummary {
  totalWorkers: number;
  totalFarms: number;
  workersEntering: number;
  workersLeaving: number;
}

export default function Index() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await getDashboardSummary();

        if (isMounted) {
          setSummary({
            totalWorkers: data.totalWorkers,
            totalFarms: data.totalFarms,
            workersEntering: data.workersEntering,
            workersLeaving: data.workersLeaving,
          });
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error fetching dashboard summary:", err);
          setError("Impossible de charger les données du tableau de bord");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Layout>
      <div className="space-y-8 sm:space-y-12">
        {/* Introduction Section */}
        <div className="text-center space-y-2 sm:space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Bienvenue sur le Tableau de bord RH
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Gérez tous les aspects de vos ressources humaines dans une seule plateforme centralisée. Sélectionnez une catégorie ci-dessous pour commencer.
          </p>
        </div>

        {/* Summary Cards */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : summary ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <SummaryCard
              icon="👥"
              title="Total Travailleurs"
              value={summary.totalWorkers}
              color="blue"
            />
            <SummaryCard
              icon="🌾"
              title="Total Fermes"
              value={summary.totalFarms}
              color="green"
            />
            <SummaryCard
              icon="📥"
              title="Travailleurs Entrants"
              value={summary.workersEntering}
              subtitle="30 derniers jours"
              color="green"
            />
            <SummaryCard
              icon="📤"
              title="Travailleurs Sortants"
              value={summary.workersLeaving}
              subtitle="30 derniers jours"
              color="orange"
            />
          </div>
        ) : null}

        {/* Categories Grid */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-4 sm:mb-6">
            Catégories RH
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
                icon={category.icon}
                title={category.title}
                description={category.description}
                href={category.href}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
