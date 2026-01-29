import { ResolumeContext } from './resolume_provider'
import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import ParameterMonitor from './parameter_monitor.js'
import ContextMenu from './context_menu.js';

/**
  * Component rendering a column within the composition
  */
function Column({ id, index, name, connected, selected }) {
    const context = useContext(ResolumeContext);
    const connect = down => {
        if (context.readOnly) return;
        context.action('trigger', `/composition/columns/by-id/${id}/connect`, down);
    };
    const select  = () => {
        if (context.readOnly) return;
        context.action('trigger', `/composition/columns/by-id/${id}/select`);
    };

    // in read-only mode, don't show context menu options
    const menu_options = context.readOnly ? {} : {
        'Add':                      { action: () => context.post('/composition/columns/add')            },
        'Remove':                   { action: () => context.remove(`/composition/columns/by-id/${id}`)  },
    };

    return (
        <ParameterMonitor.Single parameter={selected} render={selected => (
            <ParameterMonitor.Single parameter={name} render={name => (
                <ContextMenu
                    name={name.value.replace(/#/g, index+1)}
                    options={menu_options}
                >
                    <div
                        className={`column ${selected.value ? 'selected' : ''}`}
                        onClick={select}
                    >
                        <span onMouseDown={() => connect(true)} onMouseUp={() => connect(false)}>
                            ▶
                        </span>
                        {name.value.replace(/#/g, index+1)}
                    </div>
                </ContextMenu>
            )} />
        )} />
    );
}

/**
  * Property declaration for Column component
  */
Column.propTypes = {
    id: PropTypes.number.isRequired,
    index: PropTypes.number.isRequired,
    name: PropTypes.object.isRequired,
    connected: PropTypes.object.isRequired,
    selected: PropTypes.object.isRequired,
}

export default Column;
