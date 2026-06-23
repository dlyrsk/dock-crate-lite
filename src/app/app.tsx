import * as Gtk from "@gtkx/ffi/gtk";
import {
    AdwApplicationWindow, AdwHeaderBar, AdwNavigationSplitView, AdwNavigationView, AdwStatusPage,
    AdwToolbarView,
    GtkApplicationWindow,
    GtkBox,
    GtkButton,
    GtkLabel,
    quit
} from "@gtkx/react";
import { useState } from "react";
import {Provider} from "react-redux";
import {store} from "../service/Store.js";
import LiteSideNavigation from "./navigation/LiteSideNavigation.js";
import LiteStackNavigation from "./navigation/LiteStackNavigation.js";

export const App = () => {
    const [count, setCount] = useState(0);

    return (
        <Provider store={store}>
            <AdwApplicationWindow
                title="Dock Crate Lite"
                maximized
                defaultWidth={1280}
                defaultHeight={800}
                onClose={quit}
            >
                <AdwToolbarView>
                    {/*Top bar shadow effect?*/}
                    <AdwToolbarView.AddTopBar>
                        <AdwHeaderBar>
                            <AdwHeaderBar.PackStart>
                                <GtkButton iconName="list-add-symbolic" tooltipText="New Note (Ctrl+N)" onClicked={() => console.log("Add")} />
                            </AdwHeaderBar.PackStart>
                        </AdwHeaderBar>
                    </AdwToolbarView.AddTopBar>
                    <AdwNavigationSplitView
                        sidebarWidthFraction={0.3}
                        minSidebarWidth={200}
                        maxSidebarWidth={350}
                    >
                        <AdwNavigationSplitView.Page id="sidebar">
                            <LiteSideNavigation />
                        </AdwNavigationSplitView.Page>
                        <AdwNavigationSplitView.Page id="content">
                            <LiteStackNavigation />
                            {/*<AdwStatusPage*/}
                            {/*    vexpand*/}
                            {/*    iconName="document-edit-symbolic"*/}
                            {/*    title="No Container Apps"*/}
                            {/*    description="Press + to create your first note"*/}
                            {/*/>*/}
                        </AdwNavigationSplitView.Page>
                    </AdwNavigationSplitView>
                </AdwToolbarView>
            </AdwApplicationWindow>
        </Provider>

    );
};

export default App;
