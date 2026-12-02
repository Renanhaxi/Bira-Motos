'use client';

import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  Edit2,
  X,
  Search,
  Upload,
  Loader2,
  ImagePlus,
} from 'lucide-react';
import {
  Motorcycle,
  MotorcycleCategory,
  MotorcycleStatus,
} from '@/types/motorcycle';
import {
  getMotorcycles,
  saveMotorcycle,
  deleteMotorcycle,
  FALLBACK_MOTO_IMAGE,
} from '@/lib/data/motorcycles';

export default function AdminEstoquePage() {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMoto, setEditingMoto] = useState<Motorcycle | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('Honda');
  const [model, setModel] = useState('');
  const [version, setVersion] = useState('');
  const [category, setCategory] = useState<MotorcycleCategory>('Street');
  const [displacementCc, setDisplacementCc] = useState<number>(160);
  const [yearFab, setYearFab] = useState<number>(2023);
  const [yearModel, setYearModel] = useState<number>(2023);
  const [mileage, setMileage] = useState<number>(10000);
  const [brakingSystem, setBrakingSystem] = useState('ABS');
  const [starterType, setStarterType] = useState('Elétrica');
  const [transmission, setTransmission] = useState('Manual 5 marchas');
  const [fuelType, setFuelType] = useState('Flex');
  const [cooling, setCooling] = useState('Ar');
  const [color, setColor] = useState('Preta');
  const [plateEnd, setPlateEnd] = useState('0');
  const [price, setPrice] = useState<number>(19900);
  const [promoPrice, setPromoPrice] = useState<number | undefined>();
  const [downPayment, setDownPayment] = useState<number | undefined>(4000);
  const [installment, setInstallment] = useState('48x de R$ 580');
  const [images, setImages] = useState<string[]>([]);
  const [manualImageUrl, setManualImageUrl] = useState('');
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isPromotion, setIsPromotion] = useState(false);
  const [status, setStatus] = useState<MotorcycleStatus>('disponivel');
  const [saving, setSaving] = useState(false);

  const loadMotorcycles = async () => {
    setLoading(true);
    const data = await getMotorcycles();
    setMotorcycles(data);
    setLoading(false);
  };

  useEffect(() => {
    loadMotorcycles();
  }, []);

  const handleOpenAdd = () => {
    setEditingMoto(null);
    setTitle('');
    setBrand('Honda');
    setModel('');
    setVersion('');
    setCategory('Street');
    setDisplacementCc(160);
    setYearFab(2023);
    setYearModel(2023);
    setMileage(9500);
    setBrakingSystem('ABS');
    setStarterType('Elétrica');
    setTransmission('Manual 5 marchas');
    setFuelType('Flex');
    setCooling('Ar');
    setColor('Vermelha');
    setPlateEnd('5');
    setPrice(19900);
    setPromoPrice(undefined);
    setDownPayment(4000);
    setInstallment('48x de R$ 580');
    setImages([]);
    setManualImageUrl('');
    setUploadError('');
    setFeaturesText(
      'Partida Elétrica, Freio ABS, Painel Digital, Manual e Chave Reserva, Revisão Mecânica Completa Comprovada, Garantia de 90 Dias de Motor e Câmbio'
    );
    setIsFeatured(true);
    setIsPromotion(false);
    setStatus('disponivel');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (m: Motorcycle) => {
    setEditingMoto(m);
    setTitle(m.title);
    setBrand(m.brand);
    setModel(m.model);
    setVersion(m.version || '');
    setCategory(m.category);
    setDisplacementCc(m.displacement_cc);
    setYearFab(m.year_fab);
    setYearModel(m.year_model);
    setMileage(m.mileage);
    setBrakingSystem(m.braking_system);
    setStarterType(m.starter_type);
    setTransmission(m.transmission);
    setFuelType(m.fuel_type);
    setCooling(m.cooling);
    setColor(m.color || '');
    setPlateEnd(m.plate_end || '');
    setPrice(m.price);
    setPromoPrice(m.promotional_price ?? undefined);
    setDownPayment(m.down_payment_suggested ?? undefined);
    setInstallment(m.installment_suggested || '');
    setImages(m.images || []);
    setManualImageUrl('');
    setUploadError('');
    setFeaturesText((m.features || []).join(', '));
    setIsFeatured(Boolean(m.is_featured));
    setIsPromotion(Boolean(m.is_promotion));
    setStatus(m.status);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setUploadingPhotos(true);
    setUploadError('');

    try {
      const formData = new FormData();
      Array.from(fileList).forEach((file) => {
        formData.append('files', file);
      });

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || 'Erro ao enviar fotos.');
      } else if (Array.isArray(data.urls)) {
        setImages((prev) => [...prev, ...data.urls]);
      }
    } catch {
      setUploadError('Falha ao enviar fotos para o bucket moto-images.');
    } finally {
      setUploadingPhotos(false);
      e.target.value = '';
    }
  };

  const handleAddManualUrl = () => {
    const trimmed = manualImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setManualImageUrl('');
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !brand || !model || !price) return;

    setSaving(true);
    const featuresArray = featuresText
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);

    const finalImages =
      images.length > 0
        ? images
        : manualImageUrl.trim()
        ? [manualImageUrl.trim()]
        : [FALLBACK_MOTO_IMAGE];

    await saveMotorcycle({
      ...(editingMoto ? { id: editingMoto.id } : {}),
      title,
      brand,
      model,
      version,
      category,
      displacement_cc: Number(displacementCc),
      year_fab: Number(yearFab),
      year_model: Number(yearModel),
      mileage: Number(mileage),
      braking_system: brakingSystem,
      starter_type: starterType,
      transmission,
      fuel_type: fuelType,
      cooling,
      color,
      plate_end: plateEnd,
      price: Number(price),
      promotional_price: promoPrice ? Number(promoPrice) : null,
      down_payment_suggested: downPayment ? Number(downPayment) : null,
      installment_suggested: installment || null,
      images: finalImages,
      features: featuresArray,
      is_featured: isFeatured,
      is_promotion: isPromotion,
      status,
    });

    setSaving(false);
    setIsModalOpen(false);
    loadMotorcycles();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja realmente remover esta moto seminova do estoque?')) {
      await deleteMotorcycle(id);
      loadMotorcycles();
    }
  };

  const handleQuickStatusChange = async (
    m: Motorcycle,
    newStatus: MotorcycleStatus
  ) => {
    await saveMotorcycle({ ...m, status: newStatus });
    loadMotorcycles();
  };

  const filtered = motorcycles.filter(
    (m) =>
      m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
            Estoque de Motos Seminovas
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Gerencie cilindrada, quilometragem real, freios ABS/CBS, preços e status na vitrine.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-xs shadow-bira-glow transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Seminova</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Buscar por modelo, marca ou categoria..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-surface border border-white/[0.08] rounded-xl text-white text-xs placeholder-zinc-500 focus:outline-none focus:border-bira-red/60"
        />
      </div>

      {/* Motorcycles Table */}
      <div className="card-machined rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.07] text-zinc-400 font-mono text-[10.5px] uppercase tracking-wider bg-[#0B0B0F]">
                <th className="py-3.5 px-4">Seminova</th>
                <th className="py-3.5 px-4">Cilindrada / Cat.</th>
                <th className="py-3.5 px-4">Ano / Km Real</th>
                <th className="py-3.5 px-4">Valor</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] text-zinc-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    Carregando pátio...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-400">
                    Nenhuma motocicleta encontrada.
                  </td>
                </tr>
              ) : (
                filtered.map((m) => (
                  <tr key={m.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 rounded-lg overflow-hidden bg-black/50 flex-shrink-0 border border-white/10">
                          <img
                            src={m.images[0] || FALLBACK_MOTO_IMAGE}
                            alt={m.title}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_MOTO_IMAGE;
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-white line-clamp-1">
                            {m.title}
                          </p>
                          <span className="text-[10.5px] font-mono text-zinc-400 uppercase">
                            {m.brand} · Freio {m.braking_system}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <div className="text-white font-semibold">
                        {m.displacement_cc} cc
                      </div>
                      <div className="text-[10.5px] text-bira-redLight">
                        {m.category}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-zinc-300">
                      <div>
                        {m.year_fab}/{m.year_model}
                      </div>
                      <div className="text-[10.5px] text-zinc-400">
                        {m.mileage.toLocaleString('pt-BR')} km
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      <div className="font-semibold text-white">
                        {new Intl.NumberFormat('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                          maximumFractionDigits: 0,
                        }).format(m.promotional_price || m.price)}
                      </div>
                      {m.promotional_price && (
                        <div className="text-[10.5px] text-zinc-500 line-through">
                          {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                            maximumFractionDigits: 0,
                          }).format(m.price)}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={m.status}
                        onChange={(e) =>
                          handleQuickStatusChange(
                            m,
                            e.target.value as MotorcycleStatus
                          )
                        }
                        className={`text-xs font-medium rounded-lg px-2.5 py-1 border bg-[#070709] transition-colors ${
                          m.status === 'disponivel'
                            ? 'text-emerald-400 border-emerald-500/35'
                            : m.status === 'reservado'
                            ? 'text-bira-amberLight border-bira-amber/35'
                            : 'text-zinc-400 border-zinc-700'
                        }`}
                      >
                        <option value="disponivel">Disponível</option>
                        <option value="reservado">Reservada</option>
                        <option value="vendido">Vendida</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(m)}
                          className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-zinc-300 hover:text-white transition-colors"
                          title="Editar"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m.id)}
                          className="p-2 rounded-lg bg-white/[0.04] hover:bg-red-950/50 text-zinc-400 hover:text-red-400 transition-colors"
                          title="Remover"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/82 backdrop-blur-sm overflow-y-auto">
          <div className="card-machined rounded-3xl p-6 sm:p-8 max-w-2xl w-full my-8 relative max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-white/[0.04] text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-xl font-display font-bold text-white mb-6">
              {editingMoto
                ? 'Editar Moto Seminova'
                : 'Cadastrar Seminova — Bira Motos'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Photo Upload */}
              <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-bira-redLight">
                    Fotos da Moto ({images.length})
                  </span>

                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bira-red hover:bg-bira-redDark text-white text-xs font-semibold cursor-pointer transition-colors">
                    {uploadingPhotos ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>Bucket moto-images</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      multiple
                      disabled={uploadingPhotos}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {uploadError && <p className="text-xs text-amber-300">{uploadError}</p>}

                {images.length > 0 && (
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative w-24 h-16 rounded-lg overflow-hidden border border-white/15 flex-shrink-0"
                      >
                        <img
                          src={img || FALLBACK_MOTO_IMAGE}
                          alt={`Foto ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/80 text-white flex items-center justify-center text-[10px]"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="Cole a URL de uma imagem da moto (https://...)"
                    value={manualImageUrl}
                    onChange={(e) => setManualImageUrl(e.target.value)}
                    className="flex-1 px-3 py-2 bg-[#111115] border border-white/[0.08] rounded-xl text-white text-xs focus:outline-none focus:border-bira-red/60"
                  />
                  <button
                    type="button"
                    onClick={handleAddManualUrl}
                    className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-xs text-zinc-200 font-medium inline-flex items-center gap-1"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Título da Seminova
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Honda CG 160 Titan FlexOne"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Marca
                  </label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Modelo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="CG 160 Titan"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Categoria
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as MotorcycleCategory)
                    }
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  >
                    <option value="Street">Street</option>
                    <option value="Scooter">Scooter</option>
                    <option value="Trail">Trail</option>
                    <option value="Naked">Naked</option>
                    <option value="Custom">Custom</option>
                    <option value="Esportiva">Esportiva</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Cilindrada (cc)
                  </label>
                  <input
                    type="number"
                    value={displacementCc}
                    onChange={(e) => setDisplacementCc(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Ano Fab.
                  </label>
                  <input
                    type="number"
                    value={yearFab}
                    onChange={(e) => setYearFab(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Ano Mod.
                  </label>
                  <input
                    type="number"
                    value={yearModel}
                    onChange={(e) => setYearModel(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Km Real
                  </label>
                  <input
                    type="number"
                    value={mileage}
                    onChange={(e) => setMileage(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Freios
                  </label>
                  <select
                    value={brakingSystem}
                    onChange={(e) => setBrakingSystem(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  >
                    <option value="ABS">ABS</option>
                    <option value="CBS">CBS</option>
                    <option value="Disco">Disco</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Partida
                  </label>
                  <select
                    value={starterType}
                    onChange={(e) => setStarterType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  >
                    <option value="Elétrica">Elétrica</option>
                    <option value="Elétrica / Pedal">Elétrica / Pedal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Combustível
                  </label>
                  <select
                    value={fuelType}
                    onChange={(e) => setFuelType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  >
                    <option value="Flex">Flex</option>
                    <option value="Gasolina">Gasolina</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Cor
                  </label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Preço (R$)
                  </label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Preço Oferta (opcional)
                  </label>
                  <input
                    type="number"
                    placeholder="Opcional"
                    value={promoPrice || ''}
                    onChange={(e) =>
                      setPromoPrice(
                        e.target.value ? Number(e.target.value) : undefined
                      )
                    }
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Parcela sugerida
                  </label>
                  <input
                    type="text"
                    placeholder="48x de R$ 560"
                    value={installment}
                    onChange={(e) => setInstallment(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                  Tags & Diferenciais (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#070709] border border-white/[0.08] rounded-xl text-white text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-1">
                <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPromotion}
                    onChange={(e) => setIsPromotion(e.target.checked)}
                    className="rounded accent-bira-red"
                  />
                  <span>Selo Oferta Seminova</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded accent-bira-red"
                  />
                  <span>Destacar na vitrine</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-300 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-bira-red hover:bg-bira-redDark text-white font-semibold text-xs shadow-bira-glow disabled:opacity-50"
                >
                  {saving ? 'Salvando...' : 'Salvar Seminova'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
