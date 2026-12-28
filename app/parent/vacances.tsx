import { useState } from "react";
import { Alert, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api, errorMessage } from "../../src/api/client";
import { keys, learnerPath, useLearners } from "../../src/api/hooks";
import type { HolidaySettings } from "../../src/api/types";
import { Chip } from "../../src/components/Chip";
import { DateField } from "../../src/components/DateField";
import { Field } from "../../src/components/Field";
import { Button, Card, ErrorBox, Loading, Page, T, TopBar } from "../../src/components/ui";
import { de } from "../../src/lib/format";
import { dayLabel, parentPostcardText } from "../../src/lib/holidays";
import { color, space } from "../../src/theme/tokens";

// Mode vacances, côté parent : la zone de vacances scolaires de la famille
// (la même que dans Passerelle), le suivi des vacances scolaires pour cet
// enfant, les jours de vacances en plus (voyage, pont, maladie), et le bilan
// des dernières vacances. Pendant les vacances, la série de l'enfant est à
// l'abri, ses missions deviennent de petits défis et son téléphone se tait.

const ZONES = [
  { key: "A", label: "Zone A" },
  { key: "B", label: "Zone B" },
  { key: "C", label: "Zone C" },
] as const;

const period = (start: string, end: string) => (start === end ? `Le ${dayLabel(start)}` : `Du ${dayLabel(start)} au ${dayLabel(end)}`);

export default function ParentHolidays() {
  const { lid } = useLocalSearchParams<{ lid: string }>();
  const learners = useLearners();
  const learner = learners.data?.find((l) => l.id === lid);
  const qc = useQueryClient();
  const key = ["holidays", lid];
  const q = useQuery({ queryKey: key, enabled: !!lid, queryFn: () => api.get<HolidaySettings>(`${learnerPath(lid)}/holidays`) });
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: key });
    void qc.invalidateQueries({ queryKey: keys.learners });
  };

  const zone = useMutation({ mutationFn: (z: string) => api.put("/cervelle/holidays/zone", { zone: z }), onSuccess: refresh });
  const auto = useMutation({ mutationFn: (on: boolean) => api.put(`${learnerPath(lid)}/holidays/auto`, { auto: on }), onSuccess: refresh });
  const remove = useMutation({ mutationFn: (id: string) => api.delete(`${learnerPath(lid)}/holidays/${id}`), onSuccess: refresh, onError: (e) => Alert.alert("Oups, ces jours ne sont pas retirés", errorMessage(e)) });
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [name, setName] = useState("");
  const add = useMutation({
    mutationFn: () => api.post(`${learnerPath(lid)}/holidays`, { start, end: end ?? start, name: name.trim() || undefined }),
    onSuccess: () => {
      setStart(null);
      setEnd(null);
      setName("");
      refresh();
    },
  });

  const who = learner ? de(learner.name) : "de ton enfant";
  if (q.isLoading) return <Loading />;
  if (q.error || !q.data) {
    return (
      <Page header={<TopBar title="Mode vacances" />}>
        <ErrorBox message={errorMessage(q.error)} onRetry={() => q.refetch()} />
      </Page>
    );
  }
  const s = q.data;
  const last = s.last;

  return (
    <Page header={<TopBar title="Mode vacances" />}>
      <T v="body">
        Pendant les vacances, la série {who} est à l'abri. Ses missions deviennent de petits défis, pas obligés. Son téléphone se tait, sauf pour une interro et un mot 2 jours avant la rentrée.
      </T>

      <Card style={{ gap: space.md }}>
        <T v="h3">Vacances scolaires</T>
        <T v="small">La zone de ta famille. C'est la même que dans Passerelle.</T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
          {ZONES.map((z) => (
            <Chip key={z.key} label={z.label} on={s.zone === z.key} onPress={() => zone.mutate(z.key)} />
          ))}
          <Chip label="Aucune" on={!s.zone} onPress={() => zone.mutate("none")} />
        </View>
        {s.zone ? (
          <>
            <T v="bodyBold">Suivre les vacances scolaires pour {learner?.name ?? "cet enfant"}</T>
            <View style={{ flexDirection: "row", gap: space.sm }}>
              <Chip label="Oui" on={s.auto} onPress={() => auto.mutate(true)} />
              <Chip label="Non" on={!s.auto} onPress={() => auto.mutate(false)} />
            </View>
            {s.auto && s.school.length ? (
              <View style={{ gap: 4 }}>
                <T v="small" style={{ color: color.muted }}>
                  Prochaines vacances
                </T>
                {s.school.slice(0, 3).map((h) => (
                  <T key={h.start} v="body">
                    {h.name} : {period(h.start, h.end).toLowerCase()}
                  </T>
                ))}
              </View>
            ) : null}
          </>
        ) : null}
        {zone.error || auto.error ? <ErrorBox message={errorMessage(zone.error ?? auto.error)} /> : null}
      </Card>

      <Card style={{ gap: space.md }}>
        <T v="h3">Vacances en plus</T>
        <T v="small">Un voyage, un pont, quelques jours malade : la série reste à l'abri ces jours-là.</T>
        {s.extra.map((h) => (
          <View key={h.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
            <View style={{ flex: 1 }}>
              <T v="bodyBold">{h.name}</T>
              <T v="small">{period(h.start, h.end)}</T>
            </View>
            <Button small tone="white" icon="trash" label="Retirer" loading={remove.isPending && remove.variables === h.id} onPress={() => remove.mutate(h.id)} />
          </View>
        ))}
        <DateField label="Premier jour" value={start} onChange={setStart} />
        <DateField label="Dernier jour (facultatif)" value={end} onChange={setEnd} />
        <Field label="Nom (facultatif)" value={name} onChangeText={setName} placeholder="Voyage chez mamie, ski…" maxLength={40} />
        {add.error ? <ErrorBox message={errorMessage(add.error)} /> : null}
        <Button icon="add" label="Ajouter ces jours" disabled={!start} loading={add.isPending} onPress={() => add.mutate()} />
      </Card>

      {last ? (
        <Card style={{ gap: space.sm }}>
          <T v="h3">Bilan : {last.name.toLowerCase()}</T>
          <T v="small">{period(last.start, last.end)}</T>
          <T v="body">{parentPostcardText(last)}</T>
        </Card>
      ) : null}
    </Page>
  );
}
