<script setup lang="ts">
/**
 * The three-way comparison, kept as a plain table so it reads as part of the
 * argument rather than as a separate block. On a phone each row becomes one
 * stacked line per column.
 */
import type { Bi } from '@/types'
import { useI18n } from '@/composables/useI18n'

interface CompareRow {
  label: Bi
  values: Bi[]
}

interface Comparison {
  label: Bi
  columns: Bi[]
  rows: CompareRow[]
  note: Bi
}

const props = defineProps<{ comparison: Comparison }>()
const { t } = useI18n()
const columns = props.comparison.columns.slice(1)
</script>

<template>
  <figure class="compare">
    <div class="compare__scroll">
      <table class="compare__table">
        <thead>
          <tr>
            <th scope="col" />
            <th v-for="column in columns" :key="column.en" scope="col">{{ t(column) }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in comparison.rows" :key="row.label.en">
            <th scope="row">{{ t(row.label) }}</th>
            <td
              v-for="(value, index) in row.values"
              :key="index"
              :data-col="t(columns[index])"
            >
              {{ t(value) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <figcaption>{{ t(comparison.note) }}</figcaption>
  </figure>
</template>

<style scoped>
.compare {
  margin: 1.2rem 0 0;
}

.compare__scroll {
  overflow-x: auto;
}

.compare__table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
}

.compare__table thead th {
  padding: 0 0.7rem 0.6rem;
  font-family: var(--ff-mono);
  font-size: 0.54rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-align: left;
  color: var(--ink-mute);
  border-bottom: 1px solid var(--line-strong);
}

.compare__table thead th:first-child {
  padding-left: 0;
}

.compare__table tbody th,
.compare__table tbody td {
  padding: 0.7rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--line);
  font-weight: 400;
}

.compare__table tbody th:first-child,
.compare__table tbody td:first-child {
  padding-left: 0;
}

.compare__table tbody th {
  font-size: 0.84rem;
  color: var(--ink-soft);
}

.compare__table tbody td {
  font-size: 0.9rem;
  color: var(--ink);
}

.compare__table tbody td:last-child {
  font-weight: 500;
}

.compare figcaption {
  margin-top: 0.8rem;
  font-size: 0.76rem;
  line-height: 1.55;
  color: var(--ink-mute);
}

@media (max-width: 700px) {
  .compare__table {
    min-width: 0;
  }

  .compare__table thead {
    display: none;
  }

  .compare__table,
  .compare__table tbody,
  .compare__table tr,
  .compare__table th,
  .compare__table td {
    display: block;
  }

  .compare__table tbody tr {
    padding-block: 0.8rem;
    border-bottom: 1px solid var(--line);
  }

  .compare__table tbody th {
    padding: 0 0 0.35rem;
    border-bottom: 0;
  }

  .compare__table tbody td {
    padding: 0.1rem 0;
    border-bottom: 0;
    font-size: 0.86rem;
  }

  .compare__table tbody td::before {
    content: attr(data-col) ': ';
    color: var(--ink-mute);
    font-family: var(--ff-mono);
    font-size: 0.54rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
}
</style>
