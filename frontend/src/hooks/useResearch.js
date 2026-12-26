import { useCallback, useEffect, useReducer } from 'react'
import { researchService } from '../services/researchService.js'
import { createInitialState, researchReducer } from '../state/researchState.js'

export function useResearch() {
  const [state, dispatch] = useReducer(researchReducer, undefined, () => createInitialState(researchService.getItems()))

  useEffect(() => {
    let active = true
    researchService.checkConnection().then((connection) => {
      if (active) dispatch({ type: 'api/connection', connection })
    })
    return () => { active = false }
  }, [])

  const createResearch = useCallback((topic) => {
    return researchService.createResearch(topic).then((item) => {
      dispatch({ type: 'items/add', item })
      dispatch({ type: 'api/connection', connection: 'online' })
      dispatch({ type: 'error/clear' })
      return item
    }).catch((error) => {
      if (!error.status) dispatch({ type: 'api/connection', connection: 'offline' })
      dispatch({ type: 'items/error', error: error.message })
      throw error
    })
  }, [])

  const toggleSaved = useCallback((id) => {
    const items = researchService.toggleSaved(id)
    dispatch({ type: 'items/replace', items })
  }, [])

  const removeResearch = useCallback((id) => {
    const items = researchService.remove(id)
    dispatch({ type: 'items/replace', items })
  }, [])

  const clearError = useCallback(() => dispatch({ type: 'error/clear' }), [])

  return {
    items: state.items,
    error: state.error,
    connection: state.connection,
    createResearch,
    toggleSaved,
    removeResearch,
    clearError,
  }
}
