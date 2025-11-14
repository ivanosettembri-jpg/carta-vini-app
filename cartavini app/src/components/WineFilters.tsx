import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { X } from 'lucide-react';
import type { Wine } from '../App';

interface WineFiltersProps {
  wines: Wine[];
  filters: {
    tipologia: string;
    nazionalita: string;
    regione: string;
    orderBy: 'default' | 'nome' | 'prezzo' | 'anno' | 'produttore';
  };
  onFiltersChange: (filters: any) => void;
}

export function WineFilters({ wines, filters, onFiltersChange }: WineFiltersProps) {
  // Estrai valori unici
  const tipologie = Array.from(new Set(wines.map(w => w.tipologia))).sort();
  const nazionalita = Array.from(new Set(wines.map(w => w.nazionalita))).sort();
  const regioni = Array.from(new Set(wines.map(w => w.regione))).sort();

  const hasActiveFilters = filters.tipologia || filters.nazionalita || filters.regione || filters.orderBy !== 'default';

  const resetFilters = () => {
    onFiltersChange({
      tipologia: '',
      nazionalita: '',
      regione: '',
      orderBy: 'default',
    });
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-end gap-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
            <div className="space-y-2">
              <Label htmlFor="filter-tipologia">Tipologia</Label>
              <Select
                value={filters.tipologia}
                onValueChange={(value) => onFiltersChange({ ...filters, tipologia: value })}
              >
                <SelectTrigger id="filter-tipologia">
                  <SelectValue placeholder="Tutte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">Tutte</SelectItem>
                  {tipologie.map((tip) => (
                    <SelectItem key={tip} value={tip}>
                      {tip}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter-nazionalita">Nazionalità</Label>
              <Select
                value={filters.nazionalita}
                onValueChange={(value) => onFiltersChange({ ...filters, nazionalita: value })}
              >
                <SelectTrigger id="filter-nazionalita">
                  <SelectValue placeholder="Tutte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">Tutte</SelectItem>
                  {nazionalita.map((naz) => (
                    <SelectItem key={naz} value={naz}>
                      {naz}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter-regione">Regione</Label>
              <Select
                value={filters.regione}
                onValueChange={(value) => onFiltersChange({ ...filters, regione: value })}
              >
                <SelectTrigger id="filter-regione">
                  <SelectValue placeholder="Tutte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value=" ">Tutte</SelectItem>
                  {regioni.map((reg) => (
                    <SelectItem key={reg} value={reg}>
                      {reg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter-orderby">Ordina per</Label>
              <Select
                value={filters.orderBy}
                onValueChange={(value) => onFiltersChange({ ...filters, orderBy: value })}
              >
                <SelectTrigger id="filter-orderby">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Predefinito</SelectItem>
                  <SelectItem value="nome">Nome</SelectItem>
                  <SelectItem value="produttore">Produttore</SelectItem>
                  <SelectItem value="anno">Anno (recente)</SelectItem>
                  <SelectItem value="prezzo">Prezzo (crescente)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {hasActiveFilters && (
            <Button variant="outline" size="icon" onClick={resetFilters} title="Resetta filtri">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
