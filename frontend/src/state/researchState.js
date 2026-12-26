export function createInitialState(items) {
  return { items, error: null, connection: 'checking' }
}

export function researchReducer(state, action) {
  switch (action.type) {
    case 'items/replace':
      return { ...state, items: action.items, error: null }
    case 'items/add':
      return { ...state, items: [action.item, ...state.items], error: null }
    case 'items/error':
      return { ...state, error: action.error }
    case 'error/clear':
      return { ...state, error: null }
    case 'api/connection':
      return { ...state, connection: action.connection }
    default:
      return state
  }
}
