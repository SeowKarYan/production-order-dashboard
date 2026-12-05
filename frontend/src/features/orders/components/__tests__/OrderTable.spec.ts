import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { defineComponent, h, type PropType } from 'vue'
import { describe, expect, it, vi } from 'vitest'

import OrderTable from '../OrderTable.vue'
import { useOrderStore } from '../../stores/order'
import type { Order } from '../../types/order'

const DataTableStub = defineComponent({
  props: {
    items: {
      type: Array as PropType<Order[]>,
      required: true,
    },
  },
  setup(props) {
    return () =>
      h(
        'ul',
        props.items.map((order) =>
          h(
            'li',
            { key: order.id },
            `${order.id} ${order.product_name} ${order.quantity} ${order.status}`,
          ),
        ),
      )
  },
})

describe('OrderTable', () => {
  it('renders the orders from the store', () => {
    const pinia = createPinia()
    setActivePinia(pinia)

    const store = useOrderStore()
    store.orders = [
      {
        id: 'ORD-001',
        product_name: 'Widget A',
        quantity: 12,
        status: 'Pending',
        due_date: '2026-12-10',
      },
      {
        id: 'ORD-002',
        product_name: 'Widget B',
        quantity: 5,
        status: 'Completed',
        due_date: '2026-12-12',
      },
    ]
    vi.spyOn(store, 'fetchOrders').mockResolvedValue()

    const wrapper = mount(OrderTable, {
      global: {
        plugins: [pinia],
        stubs: {
          'v-data-table-virtual': DataTableStub,
          'v-dialog': true,
          'v-card': true,
          'v-card-text': true,
          'v-form': true,
          'v-text-field': true,
          'v-select': true,
          'v-btn': true,
        },
      },
    })

    const rows = wrapper.findAll('li')
    expect(rows).toHaveLength(2)
    expect(rows[0]?.text()).toContain('ORD-001 Widget A 12 Pending')
    expect(rows[1]?.text()).toContain('ORD-002 Widget B 5 Completed')
    expect(store.fetchOrders).toHaveBeenCalledOnce()
  })
})
